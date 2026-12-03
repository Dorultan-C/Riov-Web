/**
 * Pure-function checks for the contact API. The repo has no test runner.
 * Run from novanutri-nextjs: node scripts/check-contact-security.mjs
 */
import {
  CONTACT_EMAIL_MAX,
  CONTACT_MESSAGE_MAX,
  CONTACT_NAME_MAX,
  CONTACT_RATE_DAY_MAX,
  CONTACT_RATE_SHORT_MAX,
  MAX_CONTACT_BODY_BYTES,
  RECAPTCHA_MIN_SCORE,
  RECAPTCHA_SITEVERIFY_URL,
  assessRecaptcha,
  assessRequestSource,
  clientIpFromHeaders,
  contactEmailSubject,
  contactNotificationHtml,
  contactRateLimitDocId,
  contactRateWindows,
  contactReplyTo,
  escapeHtml,
  hashContactIp,
  hostnameFromHostHeader,
  isContactBodyTooLarge,
  isHoneypotFilled,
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
  "localhost is accepted when VERCEL_ENV is unset",
  assessRecaptcha(
    { success: true, score: 0.91, action: "contact_submit", hostname: "localhost" },
    { vercelEnv: undefined, requestHostname: "localhost" },
  ).ok === true,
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
check("host header drops the port", hostnameFromHostHeader("localhost:3000") === "localhost");
check(
  "host header ignores a forwarded-host list",
  hostnameFromHostHeader("riov-web-git-abc.vercel.app, evil.example") === "riov-web-git-abc.vercel.app",
);

const ip = "203.0.113.5";
const windows = contactRateWindows(1_700_000_000_000);
check("short window allows 5", windows[0].max === CONTACT_RATE_SHORT_MAX && CONTACT_RATE_SHORT_MAX === 5);
check("day window allows 20", windows[1].max === CONTACT_RATE_DAY_MAX && CONTACT_RATE_DAY_MAX === 20);
const shortId = contactRateLimitDocId(ip, windows[0].windowId);
const dayId = contactRateLimitDocId(ip, windows[1].windowId);
const hashed = hashContactIp(ip);
check("rate-limit ids are sha256 hex and differ by window", /^[a-f0-9]{64}$/.test(shortId) && shortId !== dayId);
check("stored hash is not the raw ip and is not the doc id", hashed !== ip && hashed !== shortId && !shortId.includes("."));
check(
  "adjacent 10-minute windows use different ids",
  contactRateLimitDocId(ip, contactRateWindows(599_999)[0].windowId) !==
    contactRateLimitDocId(ip, contactRateWindows(600_000)[0].windowId),
);

if (failed > 0) {
  console.error(`contact security checks: ${passed} passed, ${failed} failed`);
  process.exit(1);
}
console.log(`contact security checks: ${passed} passed`);
