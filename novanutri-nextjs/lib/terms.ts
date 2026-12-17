import { SITE_ORIGIN } from "@/lib/privacy";

export type TermsLocale = {
  lang: string;
  htmlLang: string;
  title: string;
  termsTitle: string;
  metaHtml: string;
  contentHtml: string;
  switcherLabel: string;
  languageName: string;
  /** Empty for English (/terms); otherwise the /terms/[lang] segment. */
  path: string;
};

export function termsHref(locale: TermsLocale): string {
  return locale.path ? `/terms/${locale.path}` : "/terms";
}

export function termsCanonical(locale: TermsLocale): string {
  return `${SITE_ORIGIN}${termsHref(locale)}`;
}

export function termsAlternates(): Record<string, string> {
  return {
    en: `${SITE_ORIGIN}/terms`,
    es: `${SITE_ORIGIN}/terms/es`,
    ca: `${SITE_ORIGIN}/terms/ca`,
    fr: `${SITE_ORIGIN}/terms/fr`,
    it: `${SITE_ORIGIN}/terms/it`,
    ro: `${SITE_ORIGIN}/terms/ro`,
    da: `${SITE_ORIGIN}/terms/da`,
    de: `${SITE_ORIGIN}/terms/de`,
    "hu-HU": `${SITE_ORIGIN}/terms/hu`,
    "bg-BG": `${SITE_ORIGIN}/terms/bg`,
    "sk-SK": `${SITE_ORIGIN}/terms/sk`,
    "fi-FI": `${SITE_ORIGIN}/terms/fi`,
    "hr-HR": `${SITE_ORIGIN}/terms/hr`,
    "sl-SI": `${SITE_ORIGIN}/terms/sl`,
    "et-EE": `${SITE_ORIGIN}/terms/et`,
    "lv-LV": `${SITE_ORIGIN}/terms/lv`,
    "lt-LT": `${SITE_ORIGIN}/terms/lt`,
    "mt-MT": `${SITE_ORIGIN}/terms/mt`,
    "es-US": `${SITE_ORIGIN}/terms/es-us`,
    "nb-NO": `${SITE_ORIGIN}/terms/nb`,
    "is-IS": `${SITE_ORIGIN}/terms/is`,
    "tr-TR": `${SITE_ORIGIN}/terms/tr`,
    "sq-AL": `${SITE_ORIGIN}/terms/sq`,
    "sr-Cyrl-RS": `${SITE_ORIGIN}/terms/sr`,
    "bs-BA": `${SITE_ORIGIN}/terms/bs`,
    "mk-MK": `${SITE_ORIGIN}/terms/mk`,
    "uk-UA": `${SITE_ORIGIN}/terms/uk`,
    "hi-IN": `${SITE_ORIGIN}/terms/hi`,
    "pt-PT": `${SITE_ORIGIN}/terms/pt`,
    nl: `${SITE_ORIGIN}/terms/nl`,
    pl: `${SITE_ORIGIN}/terms/pl`,
    sv: `${SITE_ORIGIN}/terms/sv`,
    cs: `${SITE_ORIGIN}/terms/cs`,
    el: `${SITE_ORIGIN}/terms/el`,
    ru: `${SITE_ORIGIN}/terms/ru`,
    "zh-Hans": `${SITE_ORIGIN}/terms/zh`,
    "x-default": `${SITE_ORIGIN}/terms`,
  };
}
