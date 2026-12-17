export type PrivacyLocale = {
  lang: string;
  htmlLang: string;
  title: string;
  policyTitle: string;
  metaHtml: string;
  contentHtml: string;
  switcherLabel: string;
  languageName: string;
  /** Empty for English (/privacy); otherwise the /privacy/[lang] segment. */
  path: string;
};

export const SITE_ORIGIN = "https://www.riov.app";

export function privacyHref(locale: PrivacyLocale): string {
  return locale.path ? `/privacy/${locale.path}` : "/privacy";
}

export function privacyCanonical(locale: PrivacyLocale): string {
  return `${SITE_ORIGIN}${privacyHref(locale)}`;
}

export function privacyAlternates(): Record<string, string> {
  return {
    en: `${SITE_ORIGIN}/privacy`,
    es: `${SITE_ORIGIN}/privacy/es`,
    ca: `${SITE_ORIGIN}/privacy/ca`,
    fr: `${SITE_ORIGIN}/privacy/fr`,
    it: `${SITE_ORIGIN}/privacy/it`,
    ro: `${SITE_ORIGIN}/privacy/ro`,
    da: `${SITE_ORIGIN}/privacy/da`,
    de: `${SITE_ORIGIN}/privacy/de`,
    nl: `${SITE_ORIGIN}/privacy/nl`,
    pl: `${SITE_ORIGIN}/privacy/pl`,
    sv: `${SITE_ORIGIN}/privacy/sv`,
    cs: `${SITE_ORIGIN}/privacy/cs`,
    el: `${SITE_ORIGIN}/privacy/el`,
    "hu-HU": `${SITE_ORIGIN}/privacy/hu`,
    "bg-BG": `${SITE_ORIGIN}/privacy/bg`,
    "sk-SK": `${SITE_ORIGIN}/privacy/sk`,
    "fi-FI": `${SITE_ORIGIN}/privacy/fi`,
    "hr-HR": `${SITE_ORIGIN}/privacy/hr`,
    "sl-SI": `${SITE_ORIGIN}/privacy/sl`,
    "et-EE": `${SITE_ORIGIN}/privacy/et`,
    "lv-LV": `${SITE_ORIGIN}/privacy/lv`,
    "lt-LT": `${SITE_ORIGIN}/privacy/lt`,
    "mt-MT": `${SITE_ORIGIN}/privacy/mt`,
    "es-US": `${SITE_ORIGIN}/privacy/es-us`,
    "nb-NO": `${SITE_ORIGIN}/privacy/nb`,
    "is-IS": `${SITE_ORIGIN}/privacy/is`,
    "tr-TR": `${SITE_ORIGIN}/privacy/tr`,
    "sq-AL": `${SITE_ORIGIN}/privacy/sq`,
    "sr-Cyrl-RS": `${SITE_ORIGIN}/privacy/sr`,
    "bs-BA": `${SITE_ORIGIN}/privacy/bs`,
    "mk-MK": `${SITE_ORIGIN}/privacy/mk`,
    "uk-UA": `${SITE_ORIGIN}/privacy/uk`,
    "hi-IN": `${SITE_ORIGIN}/privacy/hi`,
    "pt-PT": `${SITE_ORIGIN}/privacy/pt`,
    ru: `${SITE_ORIGIN}/privacy/ru`,
    "zh-Hans": `${SITE_ORIGIN}/privacy/zh`,
    "x-default": `${SITE_ORIGIN}/privacy`,
  };
}
