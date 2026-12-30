import { applyLegalDates } from "@/content/legal-dates";

/** Languages whose published Privacy Policy on main is still 2.6, not 2.7. */
export const PRIVACY_PREVIOUS_26 = new Set([
  "bg", "bs", "ca", "cs", "da", "de", "el", "et", "fi", "fr", "hi", "hr", "hu",
  "is", "it", "lt", "lv", "mk", "mt", "nb", "nl", "pl", "ro", "sk", "sl", "sq",
  "sr", "sv", "tr", "uk",
]);

export function previousTermsHref(lang: string): string {
  return lang === "en" ? "/terms/2.3" : `/terms/2.3/${lang}`;
}

export function previousPrivacyVersion(lang: string): "2.6" | "2.7" {
  return PRIVACY_PREVIOUS_26.has(lang) ? "2.6" : "2.7";
}

export function previousPrivacyHref(lang: string): string {
  const version = previousPrivacyVersion(lang);
  return lang === "en" ? `/privacy/${version}` : `/privacy/${version}/${lang}`;
}

const TERMS_LABEL: Record<string, string> = {
  en: "Terms 2.3",
  es: "Términos 2.3",
  "es-us": "Términos 2.3",
  ca: "Termes 2.3",
  fr: "Conditions 2.3",
  it: "Termini 2.3",
  pt: "Termos 2.3",
  ro: "Termenii 2.3",
  da: "Vilkår 2.3",
  de: "Bedingungen 2.3",
  nl: "Voorwaarden 2.3",
  pl: "Regulamin 2.3",
  sv: "Villkor 2.3",
  cs: "Podmínky 2.3",
  el: "Όροι 2.3",
  hu: "Feltételek 2.3",
  bg: "Условия 2.3",
  sk: "Podmienky 2.3",
  fi: "Ehdot 2.3",
  hr: "Uvjeti 2.3",
  sl: "Pogoji 2.3",
  et: "Tingimused 2.3",
  lv: "Noteikumi 2.3",
  lt: "Sąlygos 2.3",
  mt: "Termini 2.3",
  nb: "Vilkår 2.3",
  is: "Skilmálar 2.3",
  tr: "Şartlar 2.3",
  sq: "Kushtet 2.3",
  sr: "Услови 2.3",
  bs: "Uslovi 2.3",
  mk: "Услови 2.3",
  uk: "Умови 2.3",
  hi: "नियम 2.3",
  ru: "Условия 2.3",
  zh: "条款 2.3",
};

const PRIVACY_LABEL: Record<string, string> = {
  en: "Privacy Policy",
  es: "Política de privacidad",
  "es-us": "Política de privacidad",
  ca: "Política de privadesa",
  fr: "Politique de confidentialité",
  it: "Informativa sulla privacy",
  pt: "Política de privacidade",
  ro: "Politica de confidențialitate",
  da: "Privatlivspolitik",
  de: "Datenschutzerklärung",
  nl: "Privacyverklaring",
  pl: "Polityka prywatności",
  sv: "Integritetspolicy",
  cs: "Zásady ochrany osobních údajů",
  el: "Πολιτική απορρήτου",
  hu: "Adatvédelmi tájékoztató",
  bg: "Политика за поверителност",
  sk: "Zásady ochrany osobných údajov",
  fi: "Tietosuojaseloste",
  hr: "Politika privatnosti",
  sl: "Politika zasebnosti",
  et: "Privaatsuspoliitika",
  lv: "Privātuma politika",
  lt: "Privatumo politika",
  mt: "Politika tal-Privatezza",
  nb: "Personvernerklæring",
  is: "Persónuverndarstefna",
  tr: "Gizlilik Politikası",
  sq: "Politika e Privatësisë",
  sr: "Политика приватности",
  bs: "Politika privatnosti",
  mk: "Политика за приватност",
  uk: "Політика конфіденційності",
  hi: "गोपनीयता नीति",
  ru: "Политика конфиденциальности",
  zh: "隐私政策",
};

const UNTIL: Record<string, string> = {
  en: "Until {{EFFECTIVE}}, {link} apply.",
  es: "Hasta el {{EFFECTIVE}}, se aplican los {link}.",
  "es-us": "Hasta el {{EFFECTIVE}}, se aplican los {link}.",
  ca: "Fins al {{EFFECTIVE}}, s'apliquen els {link}.",
  fr: "Jusqu'au {{EFFECTIVE}}, les {link} s'appliquent.",
  it: "Fino al {{EFFECTIVE}}, si applicano i {link}.",
  pt: "Até {{EFFECTIVE}}, aplicam-se os {link}.",
  ro: "Până la {{EFFECTIVE}}, se aplică {link}.",
  da: "Indtil {{EFFECTIVE}} gælder {link}.",
  de: "Bis zum {{EFFECTIVE}} gelten die {link}.",
  nl: "Tot {{EFFECTIVE}} zijn de {link} van toepassing.",
  pl: "Do {{EFFECTIVE}} obowiązują {link}.",
  sv: "Fram till {{EFFECTIVE}} gäller {link}.",
  cs: "Do {{EFFECTIVE}} platí {link}.",
  el: "Έως τις {{EFFECTIVE}} ισχύουν οι {link}.",
  hu: "{{EFFECTIVE}} időpontjáig a {link} alkalmazandók.",
  bg: "До {{EFFECTIVE}} се прилагат {link}.",
  sk: "Do {{EFFECTIVE}} platia {link}.",
  fi: "{{EFFECTIVE}} asti sovelletaan: {link}.",
  hr: "Do {{EFFECTIVE}} primjenjuju se {link}.",
  sl: "Do {{EFFECTIVE}} veljajo {link}.",
  et: "Kuni {{EFFECTIVE}} kehtivad {link}.",
  lv: "Līdz {{EFFECTIVE}} ir spēkā {link}.",
  lt: "Iki {{EFFECTIVE}} taikomi {link}.",
  mt: "Sa {{EFFECTIVE}}, japplikaw it-{link}.",
  nb: "Frem til {{EFFECTIVE}} gjelder {link}.",
  is: "Til {{EFFECTIVE}} gilda {link}.",
  tr: "{{EFFECTIVE}} tarihine kadar {link} geçerlidir.",
  sq: "Deri më {{EFFECTIVE}}, zbatohen {link}.",
  sr: "До {{EFFECTIVE}} примењују се {link}.",
  bs: "Do {{EFFECTIVE}} primjenjuju se {link}.",
  mk: "До {{EFFECTIVE}} се применуваат {link}.",
  uk: "До {{EFFECTIVE}} застосовуються {link}.",
  hi: "{{EFFECTIVE}} तक {link} लागू रहेंगे।",
  ru: "До {{EFFECTIVE}} применяются {link}.",
  zh: "在 {{EFFECTIVE}} 之前，适用{link}。",
};

function notice(lang: string, href: string, label: string): string {
  const template = UNTIL[lang];
  if (!template) throw new Error(`Missing pending-notice text for ${lang}`);
  const link = `<a href="${href}">${label}</a>`;
  return applyLegalDates(`<p>${template.replace("{link}", link)}</p>`);
}

export function termsPendingNotice(lang: string): string {
  return notice(lang, previousTermsHref(lang), TERMS_LABEL[lang]);
}

export function privacyPendingNotice(lang: string): string {
  const version = previousPrivacyVersion(lang);
  return notice(lang, previousPrivacyHref(lang), `${PRIVACY_LABEL[lang]} ${version}`);
}
