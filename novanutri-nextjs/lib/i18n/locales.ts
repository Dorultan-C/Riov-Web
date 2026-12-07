/**
 * Marketing-site languages. Thirty-seven, including German, Portuguese, Dutch, Polish, Swedish, Czech, Greek,
 * Hungarian, Bulgarian, Slovak, Finnish, Croatian, Slovenian, Estonian, Latvian, Lithuanian, Maltese,
 * Spanish (US), Norwegian Bokmål, Icelandic, Turkish, Albanian, Serbian, Bosnian, Macedonian, Ukrainian, Hindi, Russian, Chinese and Arabic.
 * Privacy covers every site language except Portuguese, Russian, Chinese and Arabic. Terms cover every site language except
 * Portuguese, Dutch, Polish, Swedish, Czech, Greek, Russian, Chinese and Arabic: those use the English terms. The Riov app
 * itself stays on APP_LANGS (seven): it is not available in German, Portuguese, Dutch, Polish, Swedish, Czech, Greek,
 * Hungarian, Bulgarian, Slovak, Finnish, Croatian, Slovenian, Estonian, Latvian, Lithuanian, Maltese, Spanish (US), Norwegian Bokmål, Icelandic, Turkish, Albanian, Serbian, Bosnian, Macedonian, Ukrainian, Hindi,
 * Russian, Chinese or Arabic.
 * Order matches the legal-page switchers, with Deutsch, Português, Nederlands, Polski, Svenska, Čeština, Ελληνικά,
 * Magyar, Български, Slovenčina, Suomi, Hrvatski, Slovenščina, Eesti, Latviešu, Lietuvių, Malti, Español (EE. UU.), Norsk bokmål, Íslenska, Türkçe, Shqip, Српски, Bosanski, Македонски, Українська, हिन्दी,
 * Русский, 简体中文 and العربية last.
 */
export const SITE_LANGS = ["en", "es", "ca", "fr", "it", "ro", "da", "de", "pt", "nl", "pl", "sv", "cs", "el", "hu", "bg", "sk", "fi", "hr", "sl", "et", "lv", "lt", "mt", "es-us", "nb", "is", "tr", "sq", "sr", "bs", "mk", "uk", "hi", "ru", "zh", "ar"] as const;

export type SiteLang = (typeof SITE_LANGS)[number];

/** Languages with both a Privacy Policy and a Terms page. Hungarian, Bulgarian, Slovak, Finnish, Croatian, Slovenian, Estonian, Latvian, Lithuanian, Maltese, Spanish (US), Norwegian Bokmål, Icelandic, Turkish, Albanian, Serbian, Bosnian, Macedonian, Ukrainian and Hindi are included. Do not add privacy-only locales, Russian, Chinese or Arabic here. */
export const LEGAL_LANGS = ["en", "es", "ca", "fr", "it", "ro", "da", "de", "hu", "bg", "sk", "fi", "hr", "sl", "et", "lv", "lt", "mt", "es-us", "nb", "is", "tr", "sq", "sr", "bs", "mk", "uk", "hi"] as const;

export type LegalLang = (typeof LEGAL_LANGS)[number];

/**
 * Languages with a Privacy Policy. Dutch, Polish, Swedish, Czech and Greek are privacy-only:
 * they are not in LEGAL_LANGS, so Terms stays on the English page. Russian, Chinese and Arabic are not included.
 * Hungarian, Bulgarian, Slovak, Finnish, Croatian, Slovenian, Estonian, Latvian, Lithuanian, Maltese, Spanish (US), Norwegian Bokmål, Icelandic, Turkish, Albanian, Serbian, Bosnian, Macedonian, Ukrainian and Hindi come from LEGAL_LANGS, so they have both pages.
 */
export const PRIVACY_LANGS = [...LEGAL_LANGS, "nl", "pl", "sv", "cs", "el"] as const;

export type PrivacyLang = (typeof PRIVACY_LANGS)[number];

/** Languages the Riov mobile app ships in. German, Hungarian, Bulgarian, Slovak, Finnish, Croatian, Slovenian, Estonian, Latvian, Lithuanian, Maltese, Spanish (US), Norwegian Bokmål, Icelandic, Turkish, Albanian, Serbian, Bosnian, Macedonian, Ukrainian and Hindi have both legal pages but no app locale. Portuguese, Dutch, Polish, Swedish, Czech, Greek, Russian, Chinese and Arabic have a site only. */
export const APP_LANGS = ["en", "es", "ca", "fr", "it", "ro", "da"] as const;

export function isLegalLang(lang: SiteLang): lang is LegalLang {
  return (LEGAL_LANGS as readonly string[]).includes(lang);
}

export function isPrivacyLang(lang: SiteLang): lang is PrivacyLang {
  return (PRIVACY_LANGS as readonly string[]).includes(lang);
}

/** Writing direction. Absent on a locale means left to right. */
export type TextDir = "ltr" | "rtl";

export const DEFAULT_SITE_LANG: SiteLang = "en";

/**
 * First-party, strictly functional preference cookie.
 * Stores only a language code. No Domain attribute (host-only).
 * Not HttpOnly, because the selector sets it in the browser; there is no backend.
 */
export const SITE_LANG_COOKIE = "riov_lang";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export type SiteLocale = {
  code: SiteLang;
  /** BCP 47 tag used on `<html lang>`. Matches the privacy locale files. */
  htmlLang: string;
  /** Native name, same string as the legal-page switcher. */
  name: string;
  /** Accessible label for the switcher, same string as the legal pages. */
  switcherLabel: string;
  /** Absent means left to right. Arabic sets "rtl". */
  dir?: TextDir;
};

export const SITE_LOCALES: readonly SiteLocale[] = [
  { code: "en", htmlLang: "en", name: "English", switcherLabel: "Language" },
  { code: "es", htmlLang: "es", name: "Español", switcherLabel: "Idioma" },
  { code: "ca", htmlLang: "ca", name: "Català", switcherLabel: "Idioma" },
  { code: "fr", htmlLang: "fr", name: "Français", switcherLabel: "Langue" },
  { code: "it", htmlLang: "it", name: "Italiano", switcherLabel: "Lingua" },
  { code: "ro", htmlLang: "ro", name: "Română", switcherLabel: "Limbă" },
  { code: "da", htmlLang: "da", name: "Dansk", switcherLabel: "Sprog" },
  { code: "de", htmlLang: "de", name: "Deutsch", switcherLabel: "Sprache" },
  { code: "pt", htmlLang: "pt-PT", name: "Português", switcherLabel: "Idioma" },
  { code: "nl", htmlLang: "nl-NL", name: "Nederlands", switcherLabel: "Taal" },
  { code: "pl", htmlLang: "pl-PL", name: "Polski", switcherLabel: "Język" },
  { code: "sv", htmlLang: "sv-SE", name: "Svenska", switcherLabel: "Språk" },
  { code: "cs", htmlLang: "cs-CZ", name: "Čeština", switcherLabel: "Jazyk" },
  { code: "el", htmlLang: "el-GR", name: "Ελληνικά", switcherLabel: "Γλώσσα" },
  { code: "hu", htmlLang: "hu-HU", name: "Magyar", switcherLabel: "Nyelv" },
  { code: "bg", htmlLang: "bg-BG", name: "Български", switcherLabel: "Език" },
  { code: "sk", htmlLang: "sk-SK", name: "Slovenčina", switcherLabel: "Jazyk" },
  { code: "fi", htmlLang: "fi-FI", name: "Suomi", switcherLabel: "Kieli" },
  { code: "hr", htmlLang: "hr-HR", name: "Hrvatski", switcherLabel: "Jezik" },
  { code: "sl", htmlLang: "sl-SI", name: "Slovenščina", switcherLabel: "Jezik" },
  { code: "et", htmlLang: "et-EE", name: "Eesti", switcherLabel: "Keel" },
  { code: "lv", htmlLang: "lv-LV", name: "Latviešu", switcherLabel: "Valoda" },
  { code: "lt", htmlLang: "lt-LT", name: "Lietuvių", switcherLabel: "Kalba" },
  { code: "mt", htmlLang: "mt-MT", name: "Malti", switcherLabel: "Lingwa" },
  { code: "es-us", htmlLang: "es-US", name: "Español (EE. UU.)", switcherLabel: "Idioma" },
  { code: "nb", htmlLang: "nb-NO", name: "Norsk bokmål", switcherLabel: "Språk" },
  { code: "is", htmlLang: "is-IS", name: "Íslenska", switcherLabel: "Tungumál" },
  { code: "tr", htmlLang: "tr-TR", name: "Türkçe", switcherLabel: "Dil" },
  { code: "sq", htmlLang: "sq-AL", name: "Shqip", switcherLabel: "Gjuha" },
  { code: "sr", htmlLang: "sr-Cyrl-RS", name: "Српски", switcherLabel: "Језик" },
  { code: "bs", htmlLang: "bs-BA", name: "Bosanski", switcherLabel: "Jezik" },
  { code: "mk", htmlLang: "mk-MK", name: "Македонски", switcherLabel: "Јазик" },
  { code: "uk", htmlLang: "uk-UA", name: "Українська", switcherLabel: "Мова" },
  { code: "hi", htmlLang: "hi-IN", name: "हिन्दी", switcherLabel: "भाषा" },
  { code: "ru", htmlLang: "ru", name: "Русский", switcherLabel: "Язык" },
  { code: "zh", htmlLang: "zh-Hans", name: "简体中文", switcherLabel: "语言" },
  { code: "ar", htmlLang: "ar", name: "العربية", switcherLabel: "اللغة", dir: "rtl" },
];

export function isSiteLang(value: string | null | undefined): value is SiteLang {
  return !!value && (SITE_LANGS as readonly string[]).includes(value);
}

export function localeByCode(code: SiteLang): SiteLocale {
  const match = SITE_LOCALES.find((locale) => locale.code === code);
  return match ?? SITE_LOCALES[0];
}

export function htmlLangFor(code: SiteLang): string {
  return localeByCode(code).htmlLang;
}

export function dirFor(code: SiteLang): TextDir {
  return localeByCode(code).dir ?? "ltr";
}

export function normalizePath(pathname: string): string {
  const path = pathname.split("?")[0].split("#")[0].replace(/\/$/, "");
  return path || "/";
}

export function privacyPath(lang: SiteLang): string {
  if (lang === "en" || !isPrivacyLang(lang)) return "/privacy";
  return `/privacy/${lang}`;
}

export function termsPath(lang: SiteLang): string {
  if (lang === "en" || !isLegalLang(lang)) return "/terms";
  return `/terms/${lang}`;
}

/** Consumer Health Data Privacy Policy. English, Spanish (Spain) and US Spanish only. */
export const CONSUMER_HEALTH_LANGS = ["en", "es", "es-us"] as const;

export type ConsumerHealthLang = (typeof CONSUMER_HEALTH_LANGS)[number];

export function isConsumerHealthLang(lang: SiteLang): lang is ConsumerHealthLang {
  return (CONSUMER_HEALTH_LANGS as readonly string[]).includes(lang);
}

/** English page for every site language that has no Consumer Health Data translation. */
export function consumerHealthPath(lang: SiteLang): string {
  if (lang === "es") return "/consumer-health-data/es";
  if (lang === "es-us") return "/consumer-health-data/es-us";
  return "/consumer-health-data";
}

const LEGAL_ROOTS = ["privacy", "terms", "consumer-health-data"] as const;

/**
 * When the visitor is on a privacy, terms or consumer-health-data URL, the header selector
 * navigates to that same document in the newly chosen language.
 * A site language without a privacy page goes to the English policy.
 * A site language without a terms page stays on the current URL.
 * A site language without a Consumer Health Data page goes to the English page.
 * Returns null on every other page (the copy re-renders in place).
 */
export function localizedLegalPath(pathname: string, lang: SiteLang): string | null {
  const path = normalizePath(pathname);
  for (const root of LEGAL_ROOTS) {
    const onRoot = path === `/${root}`;
    const prefix = `/${root}/`;
    if (!onRoot && !path.startsWith(prefix)) continue;
    if (!onRoot) {
      const segment = path.slice(prefix.length);
      if (!isSiteLang(segment)) return null;
    }
    if (root === "privacy") {
      // No privacy page in this language: the English policy.
      if (!isPrivacyLang(lang)) return "/privacy";
    } else if (root === "consumer-health-data") {
      return consumerHealthPath(lang);
    } else if (!isLegalLang(lang)) {
      // A site language without terms stays on the current URL.
      return path;
    }
    return lang === "en" ? `/${root}` : `/${root}/${lang}`;
  }
  return null;
}

/** Language of the legal document at this URL. `<html lang>` follows the document. */
export function documentLangFromPath(pathname: string): string | null {
  const path = normalizePath(pathname);
  for (const root of LEGAL_ROOTS) {
    if (path === `/${root}`) return "en";
    const prefix = `/${root}/`;
    if (!path.startsWith(prefix)) continue;
    const segment = path.slice(prefix.length);
    if (!isSiteLang(segment)) return null;
    const available =
      root === "privacy"
        ? isPrivacyLang(segment)
        : root === "consumer-health-data"
          ? isConsumerHealthLang(segment)
          : isLegalLang(segment);
    if (!available) return null;
    return htmlLangFor(segment);
  }
  return null;
}

export function writeSiteLangCookie(lang: SiteLang): void {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${SITE_LANG_COOKIE}=${encodeURIComponent(lang)}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}
