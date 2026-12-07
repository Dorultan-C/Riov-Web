import { SITE_ORIGIN } from "@/lib/privacy";

export type ConsumerHealthLocale = {
  lang: string;
  htmlLang: string;
  title: string;
  policyTitle: string;
  metaHtml: string;
  contentHtml: string;
  switcherLabel: string;
  languageName: string;
  /** Empty for English (/consumer-health-data); otherwise the /consumer-health-data/[lang] segment. */
  path: string;
};

export function consumerHealthHref(locale: ConsumerHealthLocale): string {
  return locale.path ? `/consumer-health-data/${locale.path}` : "/consumer-health-data";
}

export function consumerHealthCanonical(locale: ConsumerHealthLocale): string {
  return `${SITE_ORIGIN}${consumerHealthHref(locale)}`;
}

export function consumerHealthAlternates(): Record<string, string> {
  return {
    en: `${SITE_ORIGIN}/consumer-health-data`,
    es: `${SITE_ORIGIN}/consumer-health-data/es`,
    "es-US": `${SITE_ORIGIN}/consumer-health-data/es-us`,
    "x-default": `${SITE_ORIGIN}/consumer-health-data`,
  };
}
