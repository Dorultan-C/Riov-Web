/**
 * Pure-function checks for the contact API. The repo has no test runner.
 * Run from novanutri-nextjs: npm run check:contact-security
 */
import { createHash, createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import {
  CONTACT_EMAIL_MAX,
  CONTACT_HONEYPOT_FIELD,
  CONTACT_MESSAGE_MAX,
  CONTACT_NAME_MAX,
  CONTACT_RATE_DAY_MAX,
  CONTACT_RATE_LIMIT_FALLBACK_KEY,
  CONTACT_RATE_SHORT_MAX,
  HONEYPOT_RESPONSE_DELAY_MS,
  MAX_CONTACT_BODY_BYTES,
  RECAPTCHA_MIN_SCORE,
  RECAPTCHA_SITEVERIFY_URL,
  assessRecaptcha,
  assessRequestSource,
  clientIpFromHeaders,
  contactEmailSubject,
  contactNotificationHtml,
  contactRateLimitDocId,
  contactRateLimitKey,
  contactRateWindows,
  contactReplyTo,
  escapeHtml,
  hashContactIp,
  honeypotFromBody,
  hostnameFromHostHeader,
  isContactBodyTooLarge,
  isHoneypotFilled,
  isNonProductionVercelEnv,
  noteHoneypotTrip,
  rateLimitIpBucket,
  recaptchaSiteverifyFormBody,
  validateContactSubmission,
} from "../lib/contactSecurity.ts";

let failed = 0;
let passed = 0;

function check(name, condition) {
  if (!condition) {
    failed += 1;
    console.error(`FAIL ${name}`);
    return;
  }
  passed += 1;
}

const production = { vercelEnv: "production", requestHostname: "riov.app" };
const preview = { vercelEnv: "preview", requestHostname: "riov-web-git-abc.vercel.app" };

const accepted = assessRecaptcha(
  { success: true, score: 0.5, action: "contact_submit", hostname: "riov.app" },
  production,
);
check("score 0.5 on riov.app is accepted", accepted.ok === true && accepted.score === 0.5);

const www = assessRecaptcha(
  { success: true, score: 0.9, action: "contact_submit", hostname: "www.riov.app" },
  production,
);
check("www.riov.app is accepted", www.ok === true);

check(
  "low score is rejected",
  assessRecaptcha({ success: true, score: 0.49, action: "contact_submit", hostname: "riov.app" }, production).ok ===
    false,
);
check(
  "missing score is rejected",
  assessRecaptcha({ success: true, action: "contact_submit", hostname: "riov.app" }, production).reason === "score",
);
check(
  "string score is rejected",
  assessRecaptcha({ success: true, score: "0.9", action: "contact_submit", hostname: "riov.app" }, production)
    .reason === "score",
);
check(
  "NaN score is rejected",
  assessRecaptcha({ success: true, score: Number.NaN, action: "contact_submit", hostname: "riov.app" }, production)
    .reason === "score",
);
check(
  "success must be boolean true",
  assessRecaptcha({ success: 1, score: 0.9, action: "contact_submit", hostname: "riov.app" }, production).reason ===
    "success",
);
check(
  "wrong action is rejected",
  assessRecaptcha({ success: true, score: 0.9, action: "login", hostname: "riov.app" }, production).reason ===
    "action",
);
check(
  "missing action is rejected",
  assessRecaptcha({ success: true, score: 0.9, hostname: "riov.app" }, production).reason === "action",
);
check(
  "foreign hostname is rejected in production",
  assessRecaptcha(
    { success: true, score: 0.9, action: "contact_submit", hostname: "evil.example" },
    production,
  ).reason === "hostname",
);
check(
  "localhost is rejected in production",
  assessRecaptcha(
    { success: true, score: 0.9, action: "contact_submit", hostname: "localhost" },
    production,
  ).reason === "hostname",
);
check(
  "preview host is rejected in production even if Host matches",
  assessRecaptcha(
    { success: true, score: 0.9, action: "contact_submit", hostname: "riov-web-git-abc.vercel.app" },
    { vercelEnv: "production", requestHostname: "riov-web-git-abc.vercel.app" },
  ).reason === "hostname",
);
check(
  "suffix lookalike is rejected",
  assessRecaptcha(
    { success: true, score: 0.9, action: "contact_submit", hostname: "riov.app.evil.com" },
    production,
  ).reason === "hostname",
);
check(
  "localhost is rejected when VERCEL_ENV is unset",
  assessRecaptcha(
    { success: true, score: 0.91, action: "contact_submit", hostname: "localhost" },
    { vercelEnv: undefined, requestHostname: "localhost" },
  ).reason === "hostname",
);
check(
  "riov.app is accepted when VERCEL_ENV is unset",
  assessRecaptcha(
    { success: true, score: 0.91, action: "contact_submit", hostname: "riov.app" },
    { vercelEnv: undefined, requestHostname: "localhost" },
  ).ok === true,
);
check(
  "empty VERCEL_ENV is treated as production",
  assessRecaptcha(
    { success: true, score: 0.9, action: "contact_submit", hostname: "localhost" },
    { vercelEnv: "", requestHostname: "localhost" },
  ).reason === "hostname",
);
check(
  "an unexpected VERCEL_ENV is treated as production",
  assessRecaptcha(
    { success: true, score: 0.9, action: "contact_submit", hostname: "riov-web-git-abc.vercel.app" },
    { vercelEnv: "staging", requestHostname: "riov-web-git-abc.vercel.app" },
  ).reason === "hostname",
);
check(
  "only preview and development are non-production",
  isNonProductionVercelEnv("preview") === true &&
    isNonProductionVercelEnv("development") === true &&
    isNonProductionVercelEnv(undefined) === false &&
    isNonProductionVercelEnv("production") === false &&
    isNonProductionVercelEnv("staging") === false,
);
check(
  "127.0.0.1 is accepted in development",
  assessRecaptcha(
    { success: true, score: 1, action: "contact_submit", hostname: "127.0.0.1" },
    { vercelEnv: "development", requestHostname: "127.0.0.1" },
  ).ok === true,
);
check(
  "preview hostname is accepted only when it equals the request Host",
  assessRecaptcha(
    { success: true, score: 0.8, action: "contact_submit", hostname: "riov-web-git-abc.vercel.app" },
    preview,
  ).ok === true,
);
check(
  "a different preview hostname is rejected",
  assessRecaptcha(
    { success: true, score: 0.8, action: "contact_submit", hostname: "other.vercel.app" },
    preview,
  ).reason === "hostname",
);
check("minimum score constant stays 0.5", RECAPTCHA_MIN_SCORE === 0.5);
check("siteverify URL has no query string", RECAPTCHA_SITEVERIFY_URL === "https://www.google.com/recaptcha/api/siteverify");

const encoded = recaptchaSiteverifyFormBody({
  secret: "sec ret&",
  response: "tok en",
  remoteIp: "203.0.113.5",
});
check(
  "siteverify body is form-encoded and keeps the secret out of a URL",
  encoded === "secret=sec+ret%26&response=tok+en&remoteip=203.0.113.5" && !encoded.includes("http"),
);
check(
  "remoteip is omitted when absent",
  recaptchaSiteverifyFormBody({ secret: "s", response: "t" }) === "secret=s&response=t",
);

check("escape ampersand first", escapeHtml(`&<>"'`) === "&amp;&lt;&gt;&quot;&#39;");
check("escape does not double-encode", escapeHtml("&amp;") === "&amp;amp;");
const hostile = `<script>alert("x")</script>`;
const html = contactNotificationHtml({
  name: hostile,
  email: `a"@example.com`,
  message: `${hostile}\nline`,
});
check("notification html escapes name", html.includes(escapeHtml(hostile)) && !html.includes("<script>"));
check("notification html escapes email quotes", html.includes("a&quot;@example.com"));
check("newlines become br after escaping", html.includes("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;<br/>line"));

const injected = contactEmailSubject("Ada\r\nBcc: spam@evil.example");
check("subject has no CR/LF", !/[\r\n]/.test(injected));
check("subject does not keep the injected header break", !injected.includes("\nBcc"));
check(
  "subject name is capped",
  contactEmailSubject("A".repeat(200)).endsWith("A".repeat(80)) &&
    !contactEmailSubject("A".repeat(200)).includes("A".repeat(81)),
);
check(
  "subject turns unicode line separators into spaces",
  contactEmailSubject("Ada\u2028Lovelace") === "New Contact Request from Ada Lovelace" &&
    contactEmailSubject("Ada\u2029Lovelace") === "New Contact Request from Ada Lovelace",
);
const bidiSubject = contactEmailSubject("Ada\u202E\u2066Love\u200Flace");
check(
  "subject strips bidi controls",
  bidiSubject === "New Contact Request from AdaLovelace" &&
    !/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069\u2028\u2029]/.test(bidiSubject),
);
check(
  "subject falls back when the name is only bidi",
  contactEmailSubject("\u202E\u202D\u200F\u061C") === "New Contact Request from someone",
);

check("replyTo set for a valid email", contactReplyTo("ada@example.com") === "ada@example.com");
check("replyTo omitted for an invalid email", contactReplyTo("not-an-email") === undefined);
check("replyTo omitted when the email is too long", contactReplyTo(`${"a".repeat(250)}@example.com`) === undefined);

const validBody = {
  name: "Ada",
  email: "ada@example.com",
  message: "Hello",
  token: "token-value",
};
check("valid submission passes", validateContactSubmission(validBody).ok === true);
check("name length 1 passes", validateContactSubmission({ ...validBody, name: "A" }).ok === true);
check("name length 100 passes", validateContactSubmission({ ...validBody, name: "A".repeat(100) }).ok === true);
check("name length 101 fails", validateContactSubmission({ ...validBody, name: "A".repeat(101) }).ok === false);
check("blank name fails", validateContactSubmission({ ...validBody, name: "   " }).ok === false);
check("non-string name fails", validateContactSubmission({ ...validBody, name: 1 }).ok === false);
check("email over 254 fails", validateContactSubmission({ ...validBody, email: `${"a".repeat(243)}@example.com` }).ok === false);
check("email without a domain dot fails", validateContactSubmission({ ...validBody, email: "ada@localhost" }).ok === false);
check("message length 5000 passes", validateContactSubmission({ ...validBody, message: "M".repeat(5000) }).ok === true);
check("message length 5001 fails", validateContactSubmission({ ...validBody, message: "M".repeat(5001) }).ok === false);
check("empty message fails", validateContactSubmission({ ...validBody, message: "" }).ok === false);
check("missing token fails", validateContactSubmission({ name: "Ada", email: "ada@example.com", message: "Hi" }).ok === false);
check("limits match the review", CONTACT_NAME_MAX === 100 && CONTACT_EMAIL_MAX === 254 && CONTACT_MESSAGE_MAX === 5000);

check("empty honeypot is not filled", isHoneypotFilled("") === false && isHoneypotFilled("   ") === false);
check("absent honeypot is not filled", isHoneypotFilled(undefined) === false && isHoneypotFilled(null) === false);
check("text honeypot is filled", isHoneypotFilled("https://spam.example") === true);
check("honeypot field is not an autofill name", CONTACT_HONEYPOT_FIELD === "riov_leave_blank");
check(
  "honeypot reads the renamed field and ignores website",
  isHoneypotFilled(honeypotFromBody({ [CONTACT_HONEYPOT_FIELD]: "https://spam.example" })) === true &&
    isHoneypotFilled(honeypotFromBody({ website: "https://spam.example" })) === false &&
    isHoneypotFilled(honeypotFromBody({ [CONTACT_HONEYPOT_FIELD]: "   " })) === false,
);
check(
  "honeypot delay matches a real send",
  HONEYPOT_RESPONSE_DELAY_MS >= 500 && HONEYPOT_RESPONSE_DELAY_MS <= 2000,
);

check("20 KB is allowed", isContactBodyTooLarge(MAX_CONTACT_BODY_BYTES) === false && MAX_CONTACT_BODY_BYTES === 20 * 1024);
check("over 20 KB is rejected", isContactBodyTooLarge(MAX_CONTACT_BODY_BYTES + 1) === true);

check(
  "production origin allowlist",
  assessRequestSource({ vercelEnv: "production", origin: "https://riov.app", referer: null }).ok === true &&
    assessRequestSource({ vercelEnv: "production", origin: "https://www.riov.app", referer: null }).ok === true,
);
check(
  "production rejects a foreign origin",
  assessRequestSource({ vercelEnv: "production", origin: "https://evil.example", referer: "https://riov.app/" }).reason ===
    "origin",
);
check(
  "production rejects http and lookalikes",
  assessRequestSource({ vercelEnv: "production", origin: "http://riov.app", referer: null }).ok === false &&
    assessRequestSource({ vercelEnv: "production", origin: "https://riov.app.evil.com", referer: null }).ok === false &&
    assessRequestSource({ vercelEnv: "production", origin: "https://not-riov.app", referer: null }).ok === false,
);
check(
  "production uses referer only when origin is absent",
  assessRequestSource({ vercelEnv: "production", origin: null, referer: "https://www.riov.app/contact" }).ok === true &&
    assessRequestSource({ vercelEnv: "production", origin: null, referer: "https://evil.example/contact" }).reason ===
      "referer",
);
check(
  "production allows a request with neither origin nor referer",
  assessRequestSource({ vercelEnv: "production", origin: null, referer: null }).ok === true,
);
check(
  "preview does not enforce the production origin",
  assessRequestSource({ vercelEnv: "preview", origin: "https://riov-web-git-abc.vercel.app", referer: null }).ok === true,
);
check(
  "development does not enforce the production origin",
  assessRequestSource({ vercelEnv: "development", origin: "https://evil.example", referer: null }).ok === true,
);
check(
  "missing VERCEL_ENV enforces the production origin",
  assessRequestSource({ vercelEnv: undefined, origin: "https://evil.example", referer: null }).reason === "origin" &&
    assessRequestSource({ vercelEnv: undefined, origin: "https://www.riov.app", referer: null }).ok === true &&
    assessRequestSource({ vercelEnv: "", origin: "https://evil.example", referer: null }).reason === "origin",
);

const headers = {
  get(name) {
    const values = {
      "x-forwarded-for": "203.0.113.5, 10.0.0.1",
      "x-real-ip": "198.51.100.9",
    };
    return values[name] ?? null;
  },
};
check("client ip is the first x-forwarded-for entry", clientIpFromHeaders(headers) === "203.0.113.5");
check(
  "client ip falls back to x-real-ip",
  clientIpFromHeaders({
    get(name) {
      return name === "x-real-ip" ? "198.51.100.9" : null;
    },
  }) === "198.51.100.9",
);
check(
  "client ip falls back to x-vercel-forwarded-for before unknown",
  clientIpFromHeaders({
    get(name) {
      return name === "x-vercel-forwarded-for" ? "2001:db8::5, 10.0.0.1" : null;
    },
  }) === "2001:db8::5",
);
check(
  "x-real-ip wins over x-vercel-forwarded-for",
  clientIpFromHeaders({
    get(name) {
      if (name === "x-real-ip") return "198.51.100.9";
      if (name === "x-vercel-forwarded-for") return "203.0.113.8";
      return null;
    },
  }) === "198.51.100.9",
);
check(
  "a blank forwarded list does not block the vercel fallback",
  clientIpFromHeaders({
    get(name) {
      if (name === "x-forwarded-for") return "  , 10.0.0.1";
      if (name === "x-vercel-forwarded-for") return "203.0.113.9";
      return null;
    },
  }) === "203.0.113.9",
);
check("missing ip headers stay unknown", clientIpFromHeaders({ get() { return null; } }) === "unknown");
check("host header drops the port", hostnameFromHostHeader("localhost:3000") === "localhost");
check(
  "host header ignores a forwarded-host list",
  hostnameFromHostHeader("riov-web-git-abc.vercel.app, evil.example") === "riov-web-git-abc.vercel.app",
);

const ip = "203.0.113.5";
const key = "test-salt-value";
const windows = contactRateWindows(1_700_000_000_000);
check("short window allows 5", windows[0].max === CONTACT_RATE_SHORT_MAX && CONTACT_RATE_SHORT_MAX === 5);
check("day window allows 20", windows[1].max === CONTACT_RATE_DAY_MAX && CONTACT_RATE_DAY_MAX === 20);
check(
  "windows carry expiresAt",
  windows[0].expiresAtMs > 1_700_000_000_000 && windows[1].expiresAtMs > windows[0].expiresAtMs,
);
const shortId = contactRateLimitDocId(ip, windows[0].windowId, key);
const dayId = contactRateLimitDocId(ip, windows[1].windowId, key);
const hashed = hashContactIp(ip, key);
const plainSha = createHash("sha256").update(ip, "utf8").digest("hex");
const expectedHmac = createHmac("sha256", key).update(ip, "utf8").digest("hex");
const expectedDoc = createHmac("sha256", key).update(`${ip}\n${windows[0].windowId}`, "utf8").digest("hex");
check("ip hash is hmac-sha256 and not plain sha256", hashed === expectedHmac && hashed !== plainSha);
check("doc id is hmac of the bucket and window", shortId === expectedDoc && /^[a-f0-9]{64}$/.test(shortId));
check("doc ids differ by window and are not the raw ip", shortId !== dayId && hashed !== ip && shortId !== hashed && !shortId.includes("."));
check(
  "a different salt changes the doc id",
  contactRateLimitDocId(ip, windows[0].windowId, "other-salt") !== shortId,
);
check(
  "adjacent 10-minute windows use different ids",
  contactRateLimitDocId(ip, contactRateWindows(599_999)[0].windowId, key) !==
    contactRateLimitDocId(ip, contactRateWindows(600_000)[0].windowId, key),
);
check(
  "ipv6 /64 shares a bucket",
  rateLimitIpBucket("2001:db8:85a3:0:0:8a2e:370:7334") === "2001:db8:85a3:0::" &&
    rateLimitIpBucket("2001:0DB8:85a3:0000:ffff:ffff:ffff:ffff") === "2001:db8:85a3:0::" &&
    hashContactIp("2001:db8:85a3::1", key) === hashContactIp("2001:db8:85a3:0:ffff::2", key),
);
check(
  "adjacent ipv6 /64 is a different bucket",
  rateLimitIpBucket("2001:db8:85a3:1::1") === "2001:db8:85a3:1::" &&
    contactRateLimitDocId("2001:db8:85a3:1::1", "10m:1", key) !==
      contactRateLimitDocId("2001:db8:85a3::1", "10m:1", key),
);
check(
  "ipv4-mapped ipv6 uses the ipv4 bucket",
  rateLimitIpBucket("::ffff:203.0.113.5") === "203.0.113.5" &&
    rateLimitIpBucket("::FFFF:cb00:7105") === "203.0.113.5" &&
    contactRateLimitDocId("::ffff:203.0.113.5", "10m:1", key) === contactRateLimitDocId("203.0.113.5", "10m:1", key),
);
check(
  "ipv4 leading zeros share a bucket and neighbors do not",
  rateLimitIpBucket("203.0.113.005") === "203.0.113.5" &&
    contactRateLimitDocId("203.0.113.5", "10m:1", key) !== contactRateLimitDocId("203.0.113.6", "10m:1", key),
);
check(
  "link-local zone id does not escape the /64",
  rateLimitIpBucket("fe80::1%eth0") === "fe80:0:0:0::" &&
    rateLimitIpBucket("[fe80::abcd%eth0]") === "fe80:0:0:0::",
);
check("unparseable ip is not the unknown bucket", rateLimitIpBucket("not-an-ip") === "not-an-ip");
check("blank ip is the unknown bucket", rateLimitIpBucket("  ") === "unknown" && rateLimitIpBucket("Unknown") === "unknown");

const saltWarnings = [];
const originalWarn = console.warn;
try {
  console.warn = (message) => {
    saltWarnings.push(String(message));
  };
  const missingA = contactRateLimitKey({ CONTACT_RATE_LIMIT_SALT: undefined });
  const missingB = contactRateLimitKey({ CONTACT_RATE_LIMIT_SALT: "   " });
  const present = contactRateLimitKey({ CONTACT_RATE_LIMIT_SALT: "  real-salt  " });
  check(
    "missing salt still returns a key",
    missingA === CONTACT_RATE_LIMIT_FALLBACK_KEY && missingB === missingA && missingA.length > 0,
  );
  check("missing salt logs one warning", saltWarnings.length === 1 && saltWarnings[0].includes("CONTACT_RATE_LIMIT_SALT"));
  check(
    "salt warning does not include an ip",
    saltWarnings[0] && !/\b(?:\d{1,3}\.){3}\d{1,3}\b/.test(saltWarnings[0]) && !saltWarnings[0].includes("::"),
  );
  check("configured salt is trimmed and does not warn again", present === "real-salt" && saltWarnings.length === 1);
} finally {
  console.warn = originalWarn;
}

const honeypotLogs = [];
const warnBeforeHoneypot = console.warn;
try {
  console.warn = (message, extra) => {
    honeypotLogs.push(`${message} ${JSON.stringify(extra)}`);
  };
  const firstTrip = noteHoneypotTrip();
  const secondTrip = noteHoneypotTrip();
  check("honeypot trip logs a counter", firstTrip === 1 && secondTrip === 2 && honeypotLogs.length === 2);
  check(
    "honeypot log does not include the submitted value",
    honeypotLogs.every((line) => line.includes("honeypot_tripped") && !line.includes("spam.example")),
  );
} finally {
  console.warn = warnBeforeHoneypot;
}

const contactUi = readFileSync(new URL("../components/Contact.tsx", import.meta.url), "utf8");
const routeSource = readFileSync(new URL("../app/api/contact/route.ts", import.meta.url), "utf8");
const securitySource = readFileSync(new URL("../lib/contactSecurity.ts", import.meta.url), "utf8");
const postSource = routeSource.slice(routeSource.indexOf("export async function POST"));
check(
  "form uses the honeypot field with autocomplete off",
  contactUi.includes(`"${CONTACT_HONEYPOT_FIELD}"`) && contactUi.includes('autoComplete="off"'),
);
check("form no longer posts a website honeypot", !contactUi.includes('"website"') && !contactUi.includes("name=\"website\""));
check("stored rate-limit record has no hashedIp", !securitySource.includes("hashedIp") && !routeSource.includes("hashedIp"));
check("route still writes expiresAt", routeSource.includes("expiresAt: Timestamp.fromDate"));
check("siteverify fetch times out", routeSource.includes("AbortSignal.timeout(5000)"));
check(
  "captcha runs before the rate-limit transaction",
  postSource.indexOf("readSiteverify(") !== -1 && postSource.indexOf("readSiteverify(") < postSource.indexOf("consumeContactRateLimit("),
);
check(
  "resend failure logs an alert and still returns success",
  routeSource.includes(
    "ALERT Contact API: Resend send failed. The contact notification email was not sent.",
  ) && routeSource.includes("return NextResponse.json({ success: true }, { status: 200 })"),
);

if (failed > 0) {
  console.error(`contact security checks: ${passed} passed, ${failed} failed`);
  process.exit(1);
}
console.log(`contact security checks: ${passed} passed`);
