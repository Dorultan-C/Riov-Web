"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { useLanguage, useSiteMessages } from "@/components/LanguageProvider";
import { privacyPath } from "@/lib/i18n/locales";

type ExecuteRecaptcha = (action: string) => Promise<string>;
type CaptchaStatus = "idle" | "loading" | "ready" | "failed";

/** Must match CONTACT_HONEYPOT_FIELD in lib/contactSecurity.ts. Not an autofill token. */
const HONEYPOT_FIELD = "riov_leave_blank";
/** Default script id from react-google-recaptcha-v3. */
const RECAPTCHA_SCRIPT_ID = "google-recaptcha-v3";
const RECAPTCHA_LOAD_TIMEOUT_MS = 15_000;
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

type ContactErrors = {
  error: string;
  errorRecaptcha: string;
  errorRejected: string;
  errorRateLimit: string;
  errorName: string;
  errorEmail: string;
  errorMessage: string;
  errorInvalid: string;
  errorUnavailable: string;
};

function messageForContactFailure(code: string | null, status: number, t: ContactErrors): string {
  switch (code) {
    case "invalid_name":
      return t.errorName;
    case "invalid_email":
      return t.errorEmail;
    case "invalid_message":
      return t.errorMessage;
    case "invalid_token":
    case "recaptcha_failed":
      return t.errorRecaptcha;
    case "invalid_request":
      return t.errorInvalid;
    case "rate_limited":
      return t.errorRateLimit;
    case "unavailable":
      return t.errorUnavailable;
    case "spam":
      return t.errorRejected;
    case "server_error":
      return t.error;
    default:
      break;
  }
  if (status === 400) return t.errorInvalid;
  if (status === 403) return t.errorRecaptcha;
  if (status === 429) return t.errorRateLimit;
  if (status === 503) return t.errorUnavailable;
  return t.error;
}

async function readContactErrorCode(response: Response): Promise<string | null> {
  try {
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) return null;
    const code = (data as { code?: unknown }).code;
    return typeof code === "string" ? code : null;
  } catch {
    return null;
  }
}

function isNetworkFailure(error: unknown): boolean {
  if (typeof navigator !== "undefined" && navigator.onLine === false) return true;
  return error instanceof TypeError;
}

function RecaptchaBridge({ onReady }: { onReady: (execute: ExecuteRecaptcha | null) => void }) {
  const { executeRecaptcha } = useGoogleReCaptcha();

  useEffect(() => {
    onReady(executeRecaptcha ?? null);
    return () => onReady(null);
  }, [executeRecaptcha, onReady]);

  return null;
}

function withPrivacyLink(template: string, linkText: string, href: string) {
  const [before, after = ""] = template.split("{link}");
  return (
    <>
      {before}
      <Link href={href} className="text-accent font-semibold underline underline-offset-2">
        {linkText}
      </Link>
      {after}
    </>
  );
}

export default function Contact() {
  const t = useSiteMessages().contact;
  const { lang } = useLanguage();
  const securityStatusId = useId();
  const submitStatusId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [captchaStatus, setCaptchaStatus] = useState<CaptchaStatus>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const executeRef = useRef<ExecuteRecaptcha | null>(null);

  const onRecaptchaReady = useCallback((execute: ExecuteRecaptcha | null) => {
    executeRef.current = execute;
    if (execute) setCaptchaStatus("ready");
  }, []);

  useEffect(() => {
    if (!consent) {
      setCaptchaStatus("idle");
      return;
    }
    if (!RECAPTCHA_SITE_KEY) {
      setCaptchaStatus("failed");
      return;
    }
    if (executeRef.current) {
      setCaptchaStatus("ready");
      return;
    }

    setCaptchaStatus("loading");
    let cancelled = false;
    const fail = () => {
      if (cancelled || executeRef.current) return;
      setCaptchaStatus("failed");
    };
    const timeoutId = window.setTimeout(fail, RECAPTCHA_LOAD_TIMEOUT_MS);

    let unbindError = () => {};
    const bindError = () => {
      const script = document.getElementById(RECAPTCHA_SCRIPT_ID);
      if (!(script instanceof HTMLScriptElement)) return false;
      script.addEventListener("error", fail);
      unbindError = () => script.removeEventListener("error", fail);
      return true;
    };
    let pollId = 0;
    if (!bindError()) {
      pollId = window.setInterval(() => {
        if (bindError()) window.clearInterval(pollId);
      }, 100);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      window.clearInterval(pollId);
      unbindError();
    };
  }, [consent]);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !email || !message || !consent) return;
    if (captchaStatus !== "ready") return;

    setLoading(true);
    setSubmitError(null);

    try {
      const executeRecaptcha = executeRef.current;
      if (!executeRecaptcha) {
        setSubmitError(t.errorRecaptcha);
        return;
      }

      // Read before the first await. React clears currentTarget once the handler yields.
      const honeypotField = new FormData(e.currentTarget).get(HONEYPOT_FIELD);
      const honeypot = typeof honeypotField === "string" ? honeypotField : "";

      let token: string;
      try {
        token = await executeRecaptcha("contact_submit");
      } catch (error) {
        console.error("Contact form: reCAPTCHA token failed", error);
        setSubmitError(t.errorRecaptcha);
        return;
      }
      if (!token) {
        setSubmitError(t.errorRecaptcha);
        return;
      }

      let response: Response;
      try {
        response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message, token, [HONEYPOT_FIELD]: honeypot }),
        });
      } catch (error) {
        console.error("Contact form: network error", error);
        setSubmitError(isNetworkFailure(error) ? t.errorOffline : t.error);
        return;
      }

      if (!response.ok) {
        const code = await readContactErrorCode(response);
        setSubmitError(messageForContactFailure(code, response.status, t));
        return;
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setConsent(false);
    } finally {
      setLoading(false);
    }
  };

  const sendDisabled = loading || captchaStatus !== "ready";
  const describedBy = [
    captchaStatus === "failed" ? securityStatusId : null,
    submitError ? submitStatusId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id="contact" className="w-full bg-surface py-20 md:py-24 px-6 border-t border-line">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-heading tracking-tight mb-4">{t.title}</h2>
        <p className="text-lg text-body mb-12">{t.intro}</p>

        {submitted ? (
          <div className="notice-ok p-8 rounded-3xl font-medium flex flex-col items-center justify-center gap-4">
            <span className="text-4xl" aria-hidden="true">📬</span>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-1">{t.receivedTitle}</h3>
              <p>{t.receivedBody}</p>
            </div>
            <button type="button" onClick={() => setSubmitted(false)} className="btn mt-2">
              {t.sendAnother}
            </button>
          </div>
        ) : (
          <form className="relative flex flex-col gap-6 text-start" onSubmit={handleContactSubmit}>
            {/* Honeypot: people leave this empty. Clipped, not display:none, so bots still fill it. */}
            <div aria-hidden="true" className="absolute m-[-1px] h-px w-px overflow-hidden whitespace-nowrap border-0 p-0 [clip:rect(0,0,0,0)]">
              <label htmlFor={HONEYPOT_FIELD}>Leave blank</label>
              <input
                type="text"
                id={HONEYPOT_FIELD}
                name={HONEYPOT_FIELD}
                dir="auto"
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-bold text-heading ms-1">
                  {t.name}
                </label>
                <input
                  type="text"
                  id="name"
                  dir="auto"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="field"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-bold text-heading ms-1">
                  {t.email}
                </label>
                <input
                  type="email"
                  id="email"
                  dir="ltr"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="field"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-bold text-heading ms-1">
                {t.message}
              </label>
              <textarea
                id="message"
                dir="auto"
                required
                maxLength={5000}
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.messagePlaceholder}
                className="field resize-y"
              ></textarea>
            </div>

            <label className="flex items-start gap-3 text-sm text-body">
              <input
                type="checkbox"
                className="mt-1"
                checked={consent}
                required
                onChange={(event) => {
                  const next = event.target.checked;
                  if (!next) {
                    executeRef.current = null;
                    setCaptchaStatus("idle");
                    setSubmitError(null);
                  }
                  setConsent(next);
                }}
              />
              <span>{t.captchaConsent}</span>
            </label>

            {consent && RECAPTCHA_SITE_KEY ? (
              <GoogleReCaptchaProvider reCaptchaKey={RECAPTCHA_SITE_KEY}>
                <RecaptchaBridge onReady={onRecaptchaReady} />
              </GoogleReCaptchaProvider>
            ) : null}

            <p className="sr-only" aria-live="polite">
              {captchaStatus === "loading" ? t.securityCheckLoading : ""}
            </p>
            {captchaStatus === "failed" ? (
              <p id={securityStatusId} role="alert" className="text-sm font-medium text-heading">
                {t.securityCheckFailed}
              </p>
            ) : null}
            {submitError ? (
              <p id={submitStatusId} role="alert" className="text-sm font-medium text-heading">
                {submitError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={sendDisabled}
              aria-busy={loading || captchaStatus === "loading"}
              aria-describedby={describedBy || undefined}
              className="btn mt-2 w-full md:w-auto md:self-end"
            >
              {loading ? (
                t.sending
              ) : captchaStatus === "loading" ? (
                <span className="text-sm">{t.securityCheckLoading}</span>
              ) : (
                t.submit
              )}
            </button>

            <p className="text-sm text-muted">
              {withPrivacyLink(t.privacyNote, t.privacyLink, privacyPath(lang))}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
