import { createHmac } from "node:crypto";

/**
 * Pure checks for POST /api/contact. The route applies these in order
 * (size, honeypot, fields, origin, rate-limit read, reCAPTCHA, rate-limit
 * increment, then the stored message and email). A failed captcha increments
 * a separate counter on the 10-minute document and does not increment sends.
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
/**
 * Shared bucket when no client IP header is present.
 * Stricter than the per-address windows so that bucket cannot send much mail.
 */
export const CONTACT_RATE_UNKNOWN_SHORT_MAX = 2;
export const CONTACT_RATE_UNKNOWN_DAY_MAX = 5;
/** Production and a missing VERCEL_ENV require a salt at least this long. */
export const CONTACT_RATE_LIMIT_SALT_MIN_LENGTH = 32;
/** Name inserted into the email subject, after CR/LF are removed. */
export const CONTACT_SUBJECT_NAME_MAX = 80;

/**
 * Honeypot field. Not an autofill token (`website`, `url`, `email`, `name`, `tel`).
 * The form must use this same name and `autocomplete="off"`.
 */
export const CONTACT_HONEYPOT_FIELD = "riov_leave_blank";

/**
 * Wait before the fake honeypot 200 so the response is not obviously faster
 * than a real send (siteverify, Firestore, and Resend).
 */
export const HONEYPOT_RESPONSE_DELAY_MS = 1000;

/**
 * HMAC key used only in explicit preview or development when the salt is missing.
 * It is not secret. Production never uses it.
 */
export const CONTACT_RATE_LIMIT_FALLBACK_KEY = "contact-rate-limit-unset-salt";

const MISSING_SALT_WARNING =
  "Contact API: CONTACT_RATE_LIMIT_SALT is not set. Preview rate limiting continues with a non-secret key.";

export const CONTACT_RATE_LIMIT_SALT_ERROR =
  "Contact API: CONTACT_RATE_LIMIT_SALT is missing or shorter than 32 characters";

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

/** U+2028/U+2029 plus characters with the Unicode Bidi_Control property. */
const SUBJECT_LINE_SEPARATORS = /[\u2028\u2029]/g;
const SUBJECT_BIDI_CONTROLS = /[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;
const SUBJECT_C1_CONTROLS = /[\u0080-\u009F]/g;
const SUBJECT_ZERO_WIDTH = /[\u200B-\u200D\u2060\uFEFF]/g;

export type ValidatedContactSubmission = {
  name: string;
  email: string;
  message: string;
  token: string;
};

/** Which part of a rejected body failed. The route maps this to a stable `code`. */
export type ContactValidationField = "request" | "name" | "email" | "message" | "token";

export type ContactValidationResult =
  | { ok: true; submission: ValidatedContactSubmission }
  | { ok: false; field: ContactValidationField };

/** Stable JSON `code` for a failed `validateContactSubmission`. Status stays 400. */
export function contactErrorCodeForField(field: ContactValidationField): string {
  switch (field) {
    case "name":
      return "invalid_name";
    case "email":
      return "invalid_email";
    case "message":
      return "invalid_message";
    case "token":
      return "invalid_token";
    case "request":
      return "invalid_request";
  }
}

export type RecaptchaSiteverifyPayload = {
  success?: unknown;
  score?: unknown;
  action?: unknown;
  hostname?: unknown;
};

/**
 * Hostname rule for a siteverify response.
 *
 * Production allows only `riov.app` and `www.riov.app`. Production is every
 * `vercelEnv` other than the explicit values `"preview"` and `"development"`,
 * including a missing `VERCEL_ENV`.
 *
 * Preview and development also accept `localhost`, `127.0.0.1`, `::1`, and
 * the request's own hostname. That extra hostname is taken from the `Host`
 * header only — never from `x-forwarded-host` — and must match siteverify's
 * hostname exactly.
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
 * Origin rule. Non-production is only `VERCEL_ENV` exactly `"preview"` or
 * `"development"`. A missing or any other value is production: a present
 * `Origin` must be `https://riov.app` or `https://www.riov.app`. When
 * `Origin` is absent and `Referer` is present, the referer's origin must be
 * one of those two. Missing both headers is allowed; reCAPTCHA hostname
 * still has to match.
 */
export type RequestSourceDecision = { ok: true } | { ok: false; reason: "origin" | "referer" };

export type ContactRateWindow = {
  windowId: string;
  max: number;
  expiresAtMs: number;
};

/**
 * Document written to `contact_rate_limits`. The raw IP is never stored, and
 * neither is an IP hash. The document id is an HMAC of the rate-limit bucket
 * and the window. `expiresAt` is the end of the fixed window. A Firestore TTL
 * policy on this field has to be enabled in the Firebase console; this app
 * only writes the timestamp.
 */
export type ContactRateLimitRecord = {
  count: number;
  expiresAt: Date;
};

/** Failed siteverify attempts allowed in one 10-minute window, per IP hash. */
export const CONTACT_CAPTCHA_FAILURE_MAX = 20;
/** Field on the 10-minute `contact_rate_limits` document. Separate from `count`. */
export const CONTACT_CAPTCHA_FAILURE_FIELD = "captchaFailures";

/**
 * 10-minute rate-limit document. `count` is successful sends. `captchaFailures`
 * is failed captcha checks. `expiresAt` is the same TTL field as the send windows.
 */
export type ContactShortWindowRecord = {
  count: number;
  captchaFailures: number;
  expiresAt: Date;
};

/** Values the precheck reads from the existing rate-limit documents. */
export type ContactRateLimitPrecheck = {
  sendCounts: readonly number[];
  sendMaxes: readonly number[];
  captchaFailures: number;
};

/**
 * HMAC key for rate-limit document ids.
 * Production (`VERCEL_ENV` `production` or unset) refuses a missing salt and
 * any salt shorter than 32 characters. Preview and development use the
 * fallback key only when the salt is missing or blank.
 */
export type ContactRateLimitKeyDecision =
  | { ok: true; key: string; usedFallback: boolean }
  | { ok: false; reason: "salt" };

export function utf8ByteLength(value: string): number {
  return new TextEncoder().encode(value).byteLength;
}

export function isContactBodyTooLarge(byteLength: number): boolean {
  return byteLength > MAX_CONTACT_BODY_BYTES;
}

export function honeypotFromBody(body: unknown): unknown {
  if (!body || typeof body !== "object" || Array.isArray(body)) return undefined;
  const record = body as Record<string, unknown>;
  if (!(CONTACT_HONEYPOT_FIELD in record)) return undefined;
  return record[CONTACT_HONEYPOT_FIELD];
}

/** A filled honeypot is discarded. Blank or absent is a normal submission. */
export function isHoneypotFilled(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  return value != null;
}

let honeypotTripCount = 0;

/** One counter event per filled honeypot. The submitted value is not logged. */
export function noteHoneypotTrip(): number {
  honeypotTripCount += 1;
  console.warn("Contact API: honeypot_tripped", { count: honeypotTripCount });
  return honeypotTripCount;
}

export function isValidContactEmail(email: string): boolean {
  return email.length <= CONTACT_EMAIL_MAX && CONTACT_EMAIL_PATTERN.test(email);
}

export function validateContactSubmission(body: unknown): ContactValidationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { ok: false, field: "request" };
  const record = body as Record<string, unknown>;
  const { name: rawName, email: rawEmail, message: rawMessage, token } = record;
  if (typeof rawName !== "string") return { ok: false, field: "name" };
  if (typeof rawEmail !== "string") return { ok: false, field: "email" };
  if (typeof rawMessage !== "string") return { ok: false, field: "message" };
  if (typeof token !== "string" || token.length < 1 || token.length > CONTACT_TOKEN_MAX) {
    return { ok: false, field: "token" };
  }

  const name = rawName.trim();
  const email = rawEmail.trim();
  const message = rawMessage.trim();
  if (name.length < 1 || name.length > CONTACT_NAME_MAX) return { ok: false, field: "name" };
  if (!isValidContactEmail(email)) return { ok: false, field: "email" };
  if (message.length < 1 || message.length > CONTACT_MESSAGE_MAX) return { ok: false, field: "message" };

  return { ok: true, submission: { name, email, message, token } };
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character] ?? character);
}

export function contactEmailSubject(name: string): string {
  const singleLine = name
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(SUBJECT_C1_CONTROLS, " ")
    .replace(SUBJECT_LINE_SEPARATORS, " ")
    .replace(SUBJECT_BIDI_CONTROLS, "")
    .replace(SUBJECT_ZERO_WIDTH, "")
    .replace(/ {2,}/g, " ")
    .trim();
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

/** Preview and local dev only. Missing or any other `VERCEL_ENV` is production. */
export function isNonProductionVercelEnv(vercelEnv: string | undefined): boolean {
  return vercelEnv === "preview" || vercelEnv === "development";
}

export function isAllowedRecaptchaHostname(hostname: string, policy: RecaptchaHostnamePolicy): boolean {
  const normalized = normalizeHostname(hostname);
  if (!normalized || /[\s/\\]/.test(normalized)) return false;
  if (PRODUCTION_HOSTS.has(normalized)) return true;
  if (!isNonProductionVercelEnv(policy.vercelEnv)) return false;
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
  if (isNonProductionVercelEnv(input.vercelEnv)) return { ok: true };
  if (input.origin) {
    return isProductionSiteOrigin(input.origin) ? { ok: true } : { ok: false, reason: "origin" };
  }
  if (input.referer) {
    return isProductionSiteOrigin(input.referer) ? { ok: true } : { ok: false, reason: "referer" };
  }
  return { ok: true };
}

function firstForwardedAddress(value: string | null): string | null {
  if (!value) return null;
  const first = value.split(",")[0]?.trim() ?? "";
  return first.length > 0 ? first : null;
}

export function clientIpFromHeaders(headers: { get(name: string): string | null }): string {
  return (
    firstForwardedAddress(headers.get("x-vercel-forwarded-for")) ??
    firstForwardedAddress(headers.get("x-real-ip")) ??
    firstForwardedAddress(headers.get("x-forwarded-for")) ??
    "unknown"
  );
}

function stripIpDecorations(ip: string): string {
  let trimmed = ip.trim();
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) trimmed = trimmed.slice(1, -1);
  const zone = trimmed.indexOf("%");
  if (zone >= 0) trimmed = trimmed.slice(0, zone);
  return trimmed;
}

function parseIpv4Octets(value: string): [number, number, number, number] | null {
  const parts = value.split(".");
  if (parts.length !== 4) return null;
  const octets: [number, number, number, number] = [0, 0, 0, 0];
  for (let index = 0; index < 4; index += 1) {
    const part = parts[index];
    if (!part || !/^\d{1,3}$/.test(part)) return null;
    const octet = Number(part);
    if (octet > 255) return null;
    octets[index] = octet;
  }
  return octets;
}

function formatIpv4(octets: readonly [number, number, number, number]): string {
  return `${octets[0]}.${octets[1]}.${octets[2]}.${octets[3]}`;
}

function parseHextets(side: string): number[] | null {
  if (side === "") return [];
  const parts = side.split(":");
  const groups: number[] = [];
  for (const part of parts) {
    if (!/^[0-9a-fA-F]{1,4}$/.test(part)) return null;
    groups.push(Number.parseInt(part, 16));
  }
  return groups;
}

/** Eight 16-bit groups, or null when `address` is not an IPv6 address. */
function parseIpv6Hextets(address: string): number[] | null {
  let text = address;
  if (!text.includes(":")) return null;

  const lastColon = text.lastIndexOf(":");
  const tail = text.slice(lastColon + 1);
  if (tail.includes(".")) {
    const v4 = parseIpv4Octets(tail);
    if (!v4) return null;
    const high = ((v4[0] << 8) | v4[1]).toString(16);
    const low = ((v4[2] << 8) | v4[3]).toString(16);
    text = `${text.slice(0, lastColon + 1)}${high}:${low}`;
  }

  const halves = text.split("::");
  if (halves.length > 2) return null;
  const left = parseHextets(halves[0] ?? "");
  if (!left) return null;
  const right = halves.length === 2 ? parseHextets(halves[1] ?? "") : [];
  if (!right) return null;
  const written = left.length + right.length;
  if (halves.length === 1) {
    if (written !== 8) return null;
    return left;
  }
  if (written > 8) return null;
  return [...left, ...new Array<number>(8 - written).fill(0), ...right];
}

function isIpv4Mapped(hextets: readonly number[]): boolean {
  return (
    hextets[0] === 0 &&
    hextets[1] === 0 &&
    hextets[2] === 0 &&
    hextets[3] === 0 &&
    hextets[4] === 0 &&
    hextets[5] === 0xffff
  );
}

function formatIpv6Prefix64(hextets: readonly number[]): string {
  const groups = [hextets[0], hextets[1], hextets[2], hextets[3]].map((part) => (part ?? 0).toString(16));
  return `${groups.join(":")}::`;
}

/**
 * Rate-limit identity. IPv4 stays the address. IPv4-mapped IPv6
 * (`::ffff:a.b.c.d`) uses the embedded IPv4. Other IPv6 addresses use the
 * /64 prefix so a rotating interface id stays in one bucket. Unparseable
 * values keep their own bucket instead of sharing `unknown`.
 */
export function rateLimitIpBucket(ip: string): string {
  const trimmed = stripIpDecorations(ip);
  if (!trimmed || trimmed.toLowerCase() === "unknown") return "unknown";

  const v4 = parseIpv4Octets(trimmed);
  if (v4) return formatIpv4(v4);

  const hextets = parseIpv6Hextets(trimmed);
  if (!hextets || hextets.length !== 8) return trimmed.toLowerCase();
  if (isIpv4Mapped(hextets)) {
    const high = hextets[6] ?? 0;
    const low = hextets[7] ?? 0;
    return formatIpv4([(high >> 8) & 0xff, high & 0xff, (low >> 8) & 0xff, low & 0xff]);
  }
  return formatIpv6Prefix64(hextets);
}

function hmacSha256Hex(key: string, value: string): string {
  return createHmac("sha256", key).update(value, "utf8").digest("hex");
}

/** HMAC-SHA256 of the rate-limit bucket. The key is the server salt. */
export function hashContactIp(ip: string, key: string): string {
  return hmacSha256Hex(key, rateLimitIpBucket(ip));
}

/** HMAC-SHA256 of the bucket plus the window. The raw IP is not the document id. */
export function contactRateLimitDocId(ip: string, windowId: string, key: string): string {
  return hmacSha256Hex(key, `${rateLimitIpBucket(ip)}\n${windowId}`);
}

/** True when `ip` is an IPv4 or IPv6 address. Brackets and a zone id are ignored. */
export function isContactIpAddress(ip: string): boolean {
  const trimmed = stripIpDecorations(ip);
  if (!trimmed || trimmed.toLowerCase() === "unknown") return false;
  if (parseIpv4Octets(trimmed)) return true;
  const hextets = parseIpv6Hextets(trimmed);
  return hextets !== null && hextets.length === 8;
}

/**
 * `remoteip` for siteverify. Undefined unless the value is a real IP address.
 * The rate-limit bucket is not sent.
 */
export function contactSiteverifyRemoteIp(ip: string): string | undefined {
  const trimmed = stripIpDecorations(ip);
  if (!trimmed || trimmed.toLowerCase() === "unknown") return undefined;
  const v4 = parseIpv4Octets(trimmed);
  if (v4) return formatIpv4(v4);
  const hextets = parseIpv6Hextets(trimmed);
  if (!hextets || hextets.length !== 8) return undefined;
  return trimmed.toLowerCase();
}

export function contactRateLimitMaxes(ip: string): readonly [number, number] {
  if (rateLimitIpBucket(ip) === "unknown") {
    return [CONTACT_RATE_UNKNOWN_SHORT_MAX, CONTACT_RATE_UNKNOWN_DAY_MAX];
  }
  return [CONTACT_RATE_SHORT_MAX, CONTACT_RATE_DAY_MAX];
}

/** True when either send window is already at its max. Does not increment. */
export function contactRateLimitExceeded(counts: readonly number[], maxes: readonly number[]): boolean {
  return maxes.some((max, index) => (counts[index] ?? 0) >= max);
}

export function contactCaptchaFailuresExceeded(count: number): boolean {
  return count >= CONTACT_CAPTCHA_FAILURE_MAX;
}

/** True when send windows or the captcha-failure window should return 429. Does not increment. */
export function contactPrecheckLimited(input: ContactRateLimitPrecheck): boolean {
  return (
    contactRateLimitExceeded(input.sendCounts, input.sendMaxes) ||
    contactCaptchaFailuresExceeded(input.captchaFailures)
  );
}

function nonnegativeCount(value: number): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

/** Failed captcha: increment `captchaFailures` and leave the send count alone. */
export function captchaFailureDocument(input: {
  sendCount: number;
  captchaFailures: number;
  expiresAt: Date;
}): ContactShortWindowRecord {
  return {
    count: nonnegativeCount(input.sendCount),
    captchaFailures: nonnegativeCount(input.captchaFailures) + 1,
    expiresAt: input.expiresAt,
  };
}

/** Successful send on the 10-minute document: increment `count` and leave failures alone. */
export function successfulSendShortDocument(input: {
  sendCount: number;
  captchaFailures: number;
  expiresAt: Date;
}): ContactShortWindowRecord {
  return {
    count: nonnegativeCount(input.sendCount) + 1,
    captchaFailures: nonnegativeCount(input.captchaFailures),
    expiresAt: input.expiresAt,
  };
}

export function contactRateWindowsForIp(ip: string, nowMs: number): readonly [ContactRateWindow, ContactRateWindow] {
  const windows = contactRateWindows(nowMs);
  const [shortMax, dayMax] = contactRateLimitMaxes(ip);
  return [
    { ...windows[0], max: shortMax },
    { ...windows[1], max: dayMax },
  ];
}

/**
 * Resolves the HMAC key. Does not log. Production and a missing `VERCEL_ENV`
 * require at least 32 characters. Preview and development fall back only when
 * the salt is missing or blank.
 */
export function resolveContactRateLimitKey(input: {
  vercelEnv: string | undefined;
  salt: string | undefined;
}): ContactRateLimitKeyDecision {
  const salt = typeof input.salt === "string" ? input.salt.trim() : "";
  if (!isNonProductionVercelEnv(input.vercelEnv)) {
    if (salt.length < CONTACT_RATE_LIMIT_SALT_MIN_LENGTH) return { ok: false, reason: "salt" };
    return { ok: true, key: salt, usedFallback: false };
  }
  if (!salt) return { ok: true, key: CONTACT_RATE_LIMIT_FALLBACK_KEY, usedFallback: true };
  return { ok: true, key: salt, usedFallback: false };
}

let missingSaltWarned = false;

/** One warning when preview or development is using the non-secret fallback. The salt is not logged. */
export function noteMissingContactRateLimitSalt(): void {
  if (missingSaltWarned) return;
  missingSaltWarned = true;
  console.warn(MISSING_SALT_WARNING);
}

let unknownIpCount = 0;

/** One counter event per request that has no client IP header. */
export function noteUnknownIpBucket(): number {
  unknownIpCount += 1;
  console.warn("Contact API: unknown_ip_bucket", { count: unknownIpCount });
  return unknownIpCount;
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
