import { NextResponse } from "next/server";
import { getAdminDb, hasAdminCredentials } from "@/firebaseAdmin";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { Resend } from "resend";
import {
  CONTACT_CAPTCHA_FAILURE_FIELD,
  CONTACT_RATE_LIMIT_COLLECTION,
  HONEYPOT_RESPONSE_DELAY_MS,
  RECAPTCHA_SITEVERIFY_URL,
  CONTACT_RATE_LIMIT_SALT_ERROR,
  type ContactRateLimitRecord,
  type ContactShortWindowRecord,
  type RecaptchaSiteverifyPayload,
  assessRecaptcha,
  assessRequestSource,
  captchaFailureDocument,
  clientIpFromHeaders,
  contactEmailSubject,
  contactErrorCodeForField,
  contactNotificationHtml,
  contactNotificationText,
  contactPrecheckLimited,
  contactRateLimitDocId,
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
  successfulSendShortDocument,
  utf8ByteLength,
  validateContactSubmission,
} from "@/lib/contactSecurity";

// Never prerender or evaluate this route at build time.
export const dynamic = "force-dynamic";
// firebase-admin and node:crypto are Node APIs.
export const runtime = "nodejs";

const UNAVAILABLE = {
  error: "Contact form is temporarily unavailable. Please try again later.",
  code: "unavailable",
};
const SPAM = { error: "Spam detected", code: "spam" };
const RECAPTCHA_FAILED = { error: "Spam detected", code: "recaptcha_failed" };
const TOO_MANY = { error: "Too many requests", code: "rate_limited" };
const INVALID_REQUEST = { error: "Invalid request", code: "invalid_request" };

function tooManyRequests(): NextResponse {
  return NextResponse.json(TOO_MANY, { status: 429 });
}

function storedField(snap: { get(field: string): unknown }, field: string): number {
  const value = snap.get(field);
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;
}

function rateLimitRefs(ip: string, nowMs: number, key: string) {
  const db = getAdminDb();
  const windows = contactRateWindowsForIp(ip, nowMs);
  const failureIndex = windows.findIndex((window) => window.windowId.startsWith("10m:"));
  if (failureIndex < 0) throw new Error("Contact API: 10-minute rate-limit window is missing");
  const refs = windows.map((window) =>
    db.collection(CONTACT_RATE_LIMIT_COLLECTION).doc(contactRateLimitDocId(ip, window.windowId, key)),
  );
  return { windows, refs, failureIndex };
}

/** Read the send counters and the captcha-failure field. Does not increment. */
async function readContactRateLimit(ip: string, nowMs: number, key: string): Promise<"ok" | "limited"> {
  const { windows, refs, failureIndex } = rateLimitRefs(ip, nowMs, key);
  const snaps = await Promise.all(refs.map((ref) => ref.get()));
  const limited = contactPrecheckLimited({
    sendCounts: snaps.map((snap) => storedField(snap, "count")),
    sendMaxes: windows.map((window) => window.max),
    captchaFailures: storedField(snaps[failureIndex], CONTACT_CAPTCHA_FAILURE_FIELD),
  });
  return limited ? "limited" : "ok";
}

/** Increment send counters after a passing captcha. Failures on the 10-minute doc stay put. */
async function consumeContactRateLimit(ip: string, nowMs: number, key: string): Promise<"ok" | "limited"> {
  const { windows, refs, failureIndex } = rateLimitRefs(ip, nowMs, key);

  return getAdminDb().runTransaction(async (transaction) => {
    const snaps = [];
    for (const ref of refs) {
      snaps.push(await transaction.get(ref));
    }

    const sendCounts = snaps.map((snap) => storedField(snap, "count"));
    const captchaFailures = storedField(snaps[failureIndex], CONTACT_CAPTCHA_FAILURE_FIELD);
    if (
      contactPrecheckLimited({
        sendCounts,
        sendMaxes: windows.map((window) => window.max),
        captchaFailures,
      })
    ) {
      return "limited" as const;
    }

    windows.forEach((window, index) => {
      const expiresAt = new Date(window.expiresAtMs);
      if (index === failureIndex) {
        const next: ContactShortWindowRecord = successfulSendShortDocument({
          sendCount: sendCounts[index],
          captchaFailures,
          expiresAt,
        });
        transaction.set(refs[index], {
          count: next.count,
          captchaFailures: next.captchaFailures,
          expiresAt: Timestamp.fromDate(next.expiresAt),
        });
        return;
      }
      const record: ContactRateLimitRecord = {
        count: sendCounts[index] + 1,
        expiresAt,
      };
      transaction.set(refs[index], {
        count: record.count,
        expiresAt: Timestamp.fromDate(record.expiresAt),
      });
    });
    return "ok" as const;
  });
}

/** Count one failed captcha on the 10-minute document. Does not change the send count. */
async function recordCaptchaFailure(ip: string, nowMs: number, key: string): Promise<void> {
  const { windows, refs, failureIndex } = rateLimitRefs(ip, nowMs, key);
  const ref = refs[failureIndex];
  const expiresAt = new Date(windows[failureIndex].expiresAtMs);

  await getAdminDb().runTransaction(async (transaction) => {
    const snap = await transaction.get(ref);
    const next: ContactShortWindowRecord = captchaFailureDocument({
      sendCount: storedField(snap, "count"),
      captchaFailures: storedField(snap, CONTACT_CAPTCHA_FAILURE_FIELD),
      expiresAt,
    });
    transaction.set(ref, {
      count: next.count,
      captchaFailures: next.captchaFailures,
      expiresAt: Timestamp.fromDate(next.expiresAt),
    });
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

/** Count the failure, then return 403. If the counter write fails, return 503. */
async function rejectFailedCaptcha(ip: string, key: string, reason: string): Promise<NextResponse> {
  console.error("Contact API: reCAPTCHA rejected", reason);
  try {
    await recordCaptchaFailure(ip, Date.now(), key);
  } catch (error) {
    console.error("Contact API: captcha failure counter failed", error);
    return NextResponse.json(UNAVAILABLE, { status: 503 });
  }
  return NextResponse.json(RECAPTCHA_FAILED, { status: 403 });
}

export async function POST(req: Request) {
  const declaredLength = req.headers.get("content-length");
  if (declaredLength && Number.isFinite(Number(declaredLength)) && isContactBodyTooLarge(Number(declaredLength))) {
    return NextResponse.json(INVALID_REQUEST, { status: 400 });
  }

  let raw: string;
  try {
    raw = await req.text();
  } catch (error) {
    console.error("Contact API: failed to read body", error);
    return NextResponse.json(INVALID_REQUEST, { status: 400 });
  }
  if (isContactBodyTooLarge(utf8ByteLength(raw))) {
    return NextResponse.json(INVALID_REQUEST, { status: 400 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return NextResponse.json(INVALID_REQUEST, { status: 400 });
  }

  // Filled honeypot: same 200 as a real send, after a similar wait.
  // No Firestore write, siteverify call, or email.
  if (isHoneypotFilled(honeypotFromBody(parsed))) {
    return honeypotSuccessResponse();
  }

  const validated = validateContactSubmission(parsed);
  if (!validated.ok) {
    return NextResponse.json(
      { error: "Invalid request", code: contactErrorCodeForField(validated.field) },
      { status: 400 },
    );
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
      return tooManyRequests();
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
    return rejectFailedCaptcha(ip, saltDecision.key, siteverify.reason);
  }

  const decision = assessRecaptcha(siteverify.payload, {
    vercelEnv: process.env.VERCEL_ENV,
    requestHostname: hostnameFromHostHeader(req.headers.get("host")),
  });
  if (!decision.ok) {
    return rejectFailedCaptcha(ip, saltDecision.key, decision.reason);
  }

  try {
    const limit = await consumeContactRateLimit(ip, Date.now(), saltDecision.key);
    if (limit === "limited") {
      console.error("Contact API: rate limit exceeded");
      return tooManyRequests();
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
    return NextResponse.json({ error: "Internal server error", code: "server_error" }, { status: 500 });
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
