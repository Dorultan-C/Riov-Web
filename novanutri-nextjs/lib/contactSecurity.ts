import { createHash } from "node:crypto";

/**
 * Pure checks for POST /api/contact. The route applies these in order
 * (size, honeypot, fields, origin, rate limit, reCAPTCHA, then email).
 * Nothing here talks to Google, Firestore, or Resend.
 */

export const RECAPTCHA_SITEVERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";
export const RECAPTCHA_ACTION = "contact_submit";
export const RECAPTCHA_MIN_SCORE = 0.5;

export const CONTACT_NAME_MAX = 100;
export const CONTACT_EMAIL_MAX = 254;
export const CONTACT_MESSAGE_MAX = 5000;
export const CONTACT_TOKEN_MAX = 4096;
/** Reject the raw JSON body when it is over about 20 KB. */
export const MAX_CONTACT_BODY_BYTES = 20 * 1024;

export const CONTACT_RATE_LIMIT_COLLECTION = "contact_rate_limits";
export const CONTACT_RATE_SHORT_WINDOW_MS = 10 * 60 * 1000;
export const CONTACT_RATE_SHORT_MAX = 5;
export const CONTACT_RATE_DAY_WINDOW_MS = 24 * 60 * 60 * 1000;
export const CONTACT_RATE_DAY_MAX = 20;
/** Name inserted into the email subject, after CR/LF are removed. */
export const CONTACT_SUBJECT_NAME_MAX = 80;

const PRODUCTION_HOSTS = new Set(["riov.app", "www.riov.app"]);
const PRODUCTION_ORIGINS = new Set(["https://riov.app", "https://www.riov.app"]);
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

const CONTACT_EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export type ValidatedContactSubmission = {
  name: string;
  email: string;
  message: string;
  token: string;
};

export type ContactValidationResult =
  | { ok: true; submission: ValidatedContactSubmission }
  | { ok: false };

export type RecaptchaSiteverifyPayload = {
  success?: unknown;
  score?: unknown;
  action?: unknown;
  hostname?: unknown;
};

/**
 * Hostname rule for a siteverify response.
 *
 * Production (`vercelEnv === "production"`) accepts only `riov.app` and
 * `www.riov.app`.
 *
 * Preview and dev (`VERCEL_ENV` unset, `"preview"`, `"development"`, or any
 * other non-production value) also accept `localhost`, `127.0.0.1`, `::1`,
 * and the request's own hostname. That extra hostname is taken from the
 * `Host` header only — never from `x-forwarded-host` — and must match
 * siteverify's hostname exactly. Vercel sets `VERCEL_ENV=production` on
 * production deployments, so this branch does not run there.
 */
export type RecaptchaHostnamePolicy = {
  vercelEnv: string | undefined;
  requestHostname: string | null;
};

export type RecaptchaDecision =
  | { ok: true; score: number }
  | { ok: false; reason: "success" | "score" | "action" | "hostname" };

export type RequestSourceInput = {
  vercelEnv: string | undefined;
  origin: string | null;
  referer: string | null;
};

/**
 * Production origin rule. Outside production the check is skipped so preview
 * and local dev can post. In production, a present `Origin` must be
 * `https://riov.app` or `https://www.riov.app`. When `Origin` is absent and
 * `Referer` is present, the referer's origin must be one of those two.
 * Missing both headers is allowed; reCAPTCHA hostname still has to match.
 */
export type RequestSourceDecision = { ok: true } | { ok: false; reason: "origin" | "referer" };

export type ContactRateWindow = {
  windowId: string;
  max: number;
  expiresAtMs: number;
};

/**
 * Document written to `contact_rate_limits`. The raw IP is never stored.
 * `expiresAt` is the end of the fixed window. A Firestore TTL policy on this
 * field has to be enabled in the Firebase console; this app only writes it.
 */
export type ContactRateLimitRecord = {
  hashedIp: string;
  count: number;
  expiresAt: Date;
};

export function utf8ByteLength(value: string): number {
  return new TextEncoder().encode(value).byteLength;
}

export function isContactBodyTooLarge(byteLength: number): boolean {
  return byteLength > MAX_CONTACT_BODY_BYTES;
}

export function honeypotFromBody(body: unknown): unknown {
  if (!body || typeof body !== "object" || Array.isArray(body)) return undefined;
  if (!("website" in body)) return undefined;
  return (body as { website: unknown }).website;
}

/** A filled honeypot is discarded. Blank or absent is a normal submission. */
export function isHoneypotFilled(website: unknown): boolean {
  if (typeof website === "string") return website.trim().length > 0;
  return website != null;
}

export function isValidContactEmail(email: string): boolean {
  return email.length <= CONTACT_EMAIL_MAX && CONTACT_EMAIL_PATTERN.test(email);
}

export function validateContactSubmission(body: unknown): ContactValidationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { ok: false };
  const record = body as Record<string, unknown>;
  const { name: rawName, email: rawEmail, message: rawMessage, token } = record;
  if (typeof rawName !== "string" || typeof rawEmail !== "string" || typeof rawMessage !== "string") {
    return { ok: false };
  }
  if (typeof token !== "string" || token.length < 1 || token.length > CONTACT_TOKEN_MAX) {
    return { ok: false };
  }

  const name = rawName.trim();
  const email = rawEmail.trim();
  const message = rawMessage.trim();
  if (name.length < 1 || name.length > CONTACT_NAME_MAX) return { ok: false };
  if (!isValidContactEmail(email)) return { ok: false };
  if (message.length < 1 || message.length > CONTACT_MESSAGE_MAX) return { ok: false };

  return { ok: true, submission: { name, email, message, token } };
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character] ?? character);
}

export function contactEmailSubject(name: string): string {
  const singleLine = name.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/ {2,}/g, " ").trim();
  const capped = singleLine.slice(0, CONTACT_SUBJECT_NAME_MAX);
  return `New Contact Request from ${capped || "someone"}`;
}

export function contactReplyTo(email: string): string | undefined {
  return isValidContactEmail(email) ? email : undefined;
}

export function contactNotificationHtml(fields: Pick<ValidatedContactSubmission, "name" | "email" | "message">): string {
  const message = escapeHtml(fields.message).replace(/\r\n|\n|\r/g, "<br/>");
  return [
    "<h2>New Message from Riov Contact Form</h2>",
    `<p><strong>Name:</strong> ${escapeHtml(fields.name)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(fields.email)}</p>`,
    `<p><strong>Message:</strong><br/>${message}</p>`,
  ].join("\n");
}

export function contactNotificationText(fields: Pick<ValidatedContactSubmission, "name" | "email" | "message">): string {
  return [
    "New Message from Riov Contact Form",
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    "",
    fields.message,
  ].join("\n");
}

/** `application/x-www-form-urlencoded` body. The secret is never placed in a URL. */
export function recaptchaSiteverifyFormBody(input: {
  secret: string;
  response: string;
  remoteIp?: string;
}): string {
  const params = new URLSearchParams();
  params.set("secret", input.secret);
  params.set("response", input.response);
  if (input.remoteIp) params.set("remoteip", input.remoteIp);
  return params.toString();
}

export function hostnameFromHostHeader(hostHeader: string | null): string | null {
  if (!hostHeader) return null;
  const first = hostHeader.split(",")[0]?.trim().toLowerCase() ?? "";
  if (!first) return null;
  if (first.startsWith("[")) {
    const end = first.indexOf("]");
    if (end < 0) return null;
    return first.slice(1, end) || null;
  }
  const colon = first.lastIndexOf(":");
  if (colon > 0 && /^\d+$/.test(first.slice(colon + 1))) {
    return first.slice(0, colon) || null;
  }
  return first;
}

function normalizeHostname(hostname: string): string {
  const trimmed = hostname.trim().toLowerCase();
  return trimmed.endsWith(".") ? trimmed.slice(0, -1) : trimmed;
}

export function isAllowedRecaptchaHostname(hostname: string, policy: RecaptchaHostnamePolicy): boolean {
  const normalized = normalizeHostname(hostname);
  if (!normalized || /[\s/\\]/.test(normalized)) return false;
  if (PRODUCTION_HOSTS.has(normalized)) return true;
  if (policy.vercelEnv === "production") return false;
  if (LOCAL_HOSTS.has(normalized)) return true;
  const requestHost = policy.requestHostname ? normalizeHostname(policy.requestHostname) : "";
  return requestHost.length > 0 && normalized === requestHost;
}

export function assessRecaptcha(
  payload: RecaptchaSiteverifyPayload,
  policy: RecaptchaHostnamePolicy,
): RecaptchaDecision {
  if (payload.success !== true) return { ok: false, reason: "success" };
  if (typeof payload.score !== "number" || !Number.isFinite(payload.score) || payload.score < RECAPTCHA_MIN_SCORE) {
    return { ok: false, reason: "score" };
  }
  if (payload.action !== RECAPTCHA_ACTION) return { ok: false, reason: "action" };
  if (typeof payload.hostname !== "string" || !isAllowedRecaptchaHostname(payload.hostname, policy)) {
    return { ok: false, reason: "hostname" };
  }
  return { ok: true, score: payload.score };
}

function isProductionSiteOrigin(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return false;
  }
  if (url.username || url.password) return false;
  return PRODUCTION_ORIGINS.has(url.origin);
}

export function assessRequestSource(input: RequestSourceInput): RequestSourceDecision {
  if (input.vercelEnv !== "production") return { ok: true };
  if (input.origin) {
    return isProductionSiteOrigin(input.origin) ? { ok: true } : { ok: false, reason: "origin" };
  }
  if (input.referer) {
    return isProductionSiteOrigin(input.referer) ? { ok: true } : { ok: false, reason: "referer" };
  }
  return { ok: true };
}

export function clientIpFromHeaders(headers: { get(name: string): string | null }): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim() ?? "";
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip");
  if (realIp) {
    const first = realIp.split(",")[0]?.trim() ?? "";
    if (first) return first;
  }
  return "unknown";
}

export function hashContactIp(ip: string): string {
  return createHash("sha256").update(ip, "utf8").digest("hex");
}

/** SHA-256 of the IP plus the window. The raw IP is not the document id. */
export function contactRateLimitDocId(ip: string, windowId: string): string {
  return createHash("sha256").update(`${ip}\n${windowId}`, "utf8").digest("hex");
}

/** Fixed windows: 5 per 10 minutes and 20 per 24 hours, aligned to the Unix epoch. */
export function contactRateWindows(nowMs: number): readonly [ContactRateWindow, ContactRateWindow] {
  const shortStart = Math.floor(nowMs / CONTACT_RATE_SHORT_WINDOW_MS) * CONTACT_RATE_SHORT_WINDOW_MS;
  const dayStart = Math.floor(nowMs / CONTACT_RATE_DAY_WINDOW_MS) * CONTACT_RATE_DAY_WINDOW_MS;
  return [
    {
      windowId: `10m:${shortStart}`,
      max: CONTACT_RATE_SHORT_MAX,
      expiresAtMs: shortStart + CONTACT_RATE_SHORT_WINDOW_MS,
    },
    {
      windowId: `1d:${dayStart}`,
      max: CONTACT_RATE_DAY_MAX,
      expiresAtMs: dayStart + CONTACT_RATE_DAY_WINDOW_MS,
    },
  ];
}
