import { NextResponse } from "next/server";
import { getAdminDb, hasAdminCredentials } from "@/firebaseAdmin";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { Resend } from "resend";
import {
  CONTACT_RATE_LIMIT_COLLECTION,
  HONEYPOT_RESPONSE_DELAY_MS,
  RECAPTCHA_SITEVERIFY_URL,
  CONTACT_RATE_LIMIT_SALT_ERROR,
  type ContactRateLimitRecord,
  type RecaptchaSiteverifyPayload,
  assessRecaptcha,
  assessRequestSource,
  clientIpFromHeaders,
  contactEmailSubject,
  contactNotificationHtml,
  contactNotificationText,
  contactRateLimitDocId,
  contactRateLimitExceeded,
  contactRateWindowsForIp,
  contactReplyTo,
  contactSiteverifyRemoteIp,
  honeypotFromBody,
  hostnameFromHostHeader,
  isContactBodyTooLarge,
  isHoneypotFilled,
  noteHoneypotTrip,
  noteMissingContactRateLimitSalt,
  noteUnknownIpBucket,
  recaptchaSiteverifyFormBody,
  resolveContactRateLimitKey,
  utf8ByteLength,
  validateContactSubmission,
} from "@/lib/contactSecurity";

// Never prerender or evaluate this route at build time.
export const dynamic = "force-dynamic";
// firebase-admin and node:crypto are Node APIs.
export const runtime = "nodejs";

const UNAVAILABLE = {
  error: "Contact form is temporarily unavailable. Please try again later.",
};
const SPAM = { error: "Spam detected" };

function storedCount(snap: { get(field: string): unknown }): number {
  const value = snap.get("count");
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;
}

function rateLimitRefs(ip: string, nowMs: number, key: string) {
  const db = getAdminDb();
  const windows = contactRateWindowsForIp(ip, nowMs);
  const refs = windows.map((window) =>
    db.collection(CONTACT_RATE_LIMIT_COLLECTION).doc(contactRateLimitDocId(ip, window.windowId, key)),
  );
  return { windows, refs };
}

/** Read both counters. Does not increment, so a full window never calls siteverify. */
async function readContactRateLimit(ip: string, nowMs: number, key: string): Promise<"ok" | "limited"> {
  const { windows, refs } = rateLimitRefs(ip, nowMs, key);
  const snaps = await Promise.all(refs.map((ref) => ref.get()));
  const counts = snaps.map((snap) => storedCount(snap));
  return contactRateLimitExceeded(
    counts,
    windows.map((window) => window.max),
  )
    ? "limited"
    : "ok";
}

/** Increment after a passing captcha. The transaction re-checks the max. */
async function consumeContactRateLimit(ip: string, nowMs: number, key: string): Promise<"ok" | "limited"> {
  const { windows, refs } = rateLimitRefs(ip, nowMs, key);

  return getAdminDb().runTransaction(async (transaction) => {
    const snaps = [];
    for (const ref of refs) {
      snaps.push(await transaction.get(ref));
    }

    const counts = snaps.map((snap) => storedCount(snap));
    if (
      contactRateLimitExceeded(
        counts,
        windows.map((window) => window.max),
      )
    ) {
      return "limited" as const;
    }

    windows.forEach((window, index) => {
      const record: ContactRateLimitRecord = {
        count: counts[index] + 1,
        expiresAt: new Date(window.expiresAtMs),
      };
      transaction.set(refs[index], {
        count: record.count,
        expiresAt: Timestamp.fromDate(record.expiresAt),
      });
    });
    return "ok" as const;
  });
}

async function readSiteverify(secret: string, token: string, remoteIp: string | undefined): Promise<
  { ok: true; payload: RecaptchaSiteverifyPayload } | { ok: false; reason: string }
> {
  try {
    const response = await fetch(RECAPTCHA_SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: recaptchaSiteverifyFormBody({ secret, response: token, remoteIp }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return { ok: false, reason: `siteverify HTTP ${response.status}` };
    const payload: unknown = await response.json();
    if (!payload || typeof payload !== "object") return { ok: false, reason: "siteverify returned a non-object" };
    return { ok: true, payload };
  } catch (error) {
    // Timeout and network failures fail closed. The caller responds 403.
    console.error("Contact API: siteverify request failed", error);
    return { ok: false, reason: "siteverify fetch failed" };
  }
}

async function honeypotSuccessResponse(): Promise<NextResponse> {
  noteHoneypotTrip();
  await new Promise<void>((resolve) => {
    setTimeout(resolve, HONEYPOT_RESPONSE_DELAY_MS);
  });
  return NextResponse.json({ success: true }, { status: 200 });
}

export async function POST(req: Request) {
  const declaredLength = req.headers.get("content-length");
  if (declaredLength && Number.isFinite(Number(declaredLength)) && isContactBodyTooLarge(Number(declaredLength))) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  let raw: string;
  try {
    raw = await req.text();
  } catch (error) {
    console.error("Contact API: failed to read body", error);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (isContactBodyTooLarge(utf8ByteLength(raw))) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Filled honeypot: same 200 as a real send, after a similar wait.
  // No Firestore write, siteverify call, or email.
  if (isHoneypotFilled(honeypotFromBody(parsed))) {
    return honeypotSuccessResponse();
  }

  const validated = validateContactSubmission(parsed);
  if (!validated.ok) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const source = assessRequestSource({
    vercelEnv: process.env.VERCEL_ENV,
    origin: req.headers.get("origin"),
    referer: req.headers.get("referer"),
  });
  if (!source.ok) {
    console.error("Contact API: rejected request source", source.reason);
    return NextResponse.json(SPAM, { status: 403 });
  }

  const { name, email, message, token } = validated.submission;
  const ip = clientIpFromHeaders(req.headers);

  if (!hasAdminCredentials()) {
    console.error("Contact API: Firebase Admin credentials are not configured");
    return NextResponse.json(UNAVAILABLE, { status: 503 });
  }

  const saltDecision = resolveContactRateLimitKey({
    vercelEnv: process.env.VERCEL_ENV,
    salt: process.env.CONTACT_RATE_LIMIT_SALT,
  });
  if (!saltDecision.ok) {
    console.error(CONTACT_RATE_LIMIT_SALT_ERROR);
    return NextResponse.json(UNAVAILABLE, { status: 503 });
  }
  if (saltDecision.usedFallback) noteMissingContactRateLimitSalt();

  if (ip === "unknown") noteUnknownIpBucket();

  try {
    const observed = await readContactRateLimit(ip, Date.now(), saltDecision.key);
    if (observed === "limited") {
      console.error("Contact API: rate limit exceeded");
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }
  } catch (error) {
    console.error("Contact API: rate limit check failed", error);
    return NextResponse.json(UNAVAILABLE, { status: 503 });
  }

  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.error("Contact API: RECAPTCHA_SECRET_KEY is not configured");
    return NextResponse.json(UNAVAILABLE, { status: 503 });
  }

  const siteverify = await readSiteverify(secret, token, contactSiteverifyRemoteIp(ip));
  if (!siteverify.ok) {
    console.error("Contact API: reCAPTCHA rejected", siteverify.reason);
    return NextResponse.json(SPAM, { status: 403 });
  }

  const decision = assessRecaptcha(siteverify.payload, {
    vercelEnv: process.env.VERCEL_ENV,
    requestHostname: hostnameFromHostHeader(req.headers.get("host")),
  });
  if (!decision.ok) {
    console.error("Contact API: reCAPTCHA rejected", decision.reason);
    return NextResponse.json(SPAM, { status: 403 });
  }

  try {
    const limit = await consumeContactRateLimit(ip, Date.now(), saltDecision.key);
    if (limit === "limited") {
      console.error("Contact API: rate limit exceeded");
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }
  } catch (error) {
    console.error("Contact API: rate limit check failed", error);
    return NextResponse.json(UNAVAILABLE, { status: 503 });
  }

  try {
    await getAdminDb().collection("contact_messages").add({
      name,
      email,
      message,
      captchaScore: decision.score,
      timestamp: FieldValue.serverTimestamp(),
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const replyTo = contactReplyTo(email);
    const sent = await resend.emails.send({
      from: "Riov App <onboarding@resend.dev>",
      to: "c.dorultan@gmail.com",
      subject: contactEmailSubject(name),
      html: contactNotificationHtml({ name, email, message }),
      text: contactNotificationText({ name, email, message }),
      ...(replyTo ? { replyTo } : {}),
    });
    if (sent.error) {
      console.error(
        "ALERT Contact API: Resend send failed. The contact notification email was not sent.",
        sent.error,
      );
    }
  } catch (error) {
    console.error("ALERT Contact API: Resend send threw after the message was stored.", error);
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
