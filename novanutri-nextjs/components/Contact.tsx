"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { useLanguage, useSiteMessages } from "@/components/LanguageProvider";
import { privacyPath } from "@/lib/i18n/locales";

type ExecuteRecaptcha = (action: string) => Promise<string>;

/** Must match CONTACT_HONEYPOT_FIELD in lib/contactSecurity.ts. Not an autofill token. */
const HONEYPOT_FIELD = "riov_leave_blank";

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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const executeRef = useRef<ExecuteRecaptcha | null>(null);

  const onRecaptchaReady = useCallback((execute: ExecuteRecaptcha | null) => {
    executeRef.current = execute;
  }, []);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !email || !message || !consent) return;

    setLoading(true);

    try {
      const executeRecaptcha = executeRef.current;
      if (!executeRecaptcha) {
        alert(t.captchaLoading);
        return;
      }

      // Read before the first await. React clears currentTarget once the handler yields.
      const honeypotField = new FormData(e.currentTarget).get(HONEYPOT_FIELD);
      const honeypot = typeof honeypotField === "string" ? honeypotField : "";

      const token = await executeRecaptcha("contact_submit");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, token, [HONEYPOT_FIELD]: honeypot }),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setConsent(false);
    } catch (error) {
      console.error("Error submitting form: ", error);
      alert(t.error);
    } finally {
      setLoading(false);
    }
  };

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
                  if (!next) executeRef.current = null;
                  setConsent(next);
                }}
              />
              <span>{t.captchaConsent}</span>
            </label>

            {consent ? (
              <GoogleReCaptchaProvider reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? ""}>
                <RecaptchaBridge onReady={onRecaptchaReady} />
              </GoogleReCaptchaProvider>
            ) : null}

            <button type="submit" disabled={loading} className="btn mt-2 w-full md:w-auto md:self-end">
              {loading ? t.sending : t.submit}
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
