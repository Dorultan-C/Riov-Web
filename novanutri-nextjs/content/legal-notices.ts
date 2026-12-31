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

const PRIVACY_UNTIL_27: Record<string, string> = {
  en: "Until {{EFFECTIVE}}, the {link} applies.",
  es: "Hasta el {{EFFECTIVE}}, se aplica la {link}.",
  "es-us": "Hasta el {{EFFECTIVE}}, se aplica la {link}.",
  pt: "Até {{EFFECTIVE}}, aplica-se a {link}.",
  ru: "До {{EFFECTIVE}} применяется {link}.",
  zh: "在 {{EFFECTIVE}} 之前，适用{link}。",
};

const PRIVACY_UNTIL_26: Record<string, string> = {
  ca: "Fins al {{EFFECTIVE}}, s'apliquen la {local} en la teva llengua i la {english} més recent.",
  fr: "Jusqu'au {{EFFECTIVE}}, la {local} dans votre langue et la {english} plus récente s'appliquent.",
  it: "Fino al {{EFFECTIVE}}, si applicano la {local} nella tua lingua e la più recente {english}.",
  ro: "Până la {{EFFECTIVE}}, se aplică {local} în limba ta și {english} mai nouă.",
  da: "Indtil {{EFFECTIVE}} gælder {local} på dit sprog og den nyere {english}.",
  de: "Bis zum {{EFFECTIVE}} gelten die {local} in Ihrer Sprache und die neuere {english}.",
  nl: "Tot {{EFFECTIVE}} gelden de {local} in uw taal en de nieuwere {english}.",
  pl: "Do {{EFFECTIVE}} obowiązują {local} w Państwa języku oraz nowsza {english}.",
  sv: "Fram till {{EFFECTIVE}} gäller {local} på ditt språk och den nyare {english}.",
  cs: "Do {{EFFECTIVE}} platí {local} ve vašem jazyce a novější {english}.",
  el: "Έως τις {{EFFECTIVE}} ισχύουν η {local} στη γλώσσα σας και η νεότερη {english}.",
  hu: "{{EFFECTIVE}} időpontjáig az Ön nyelvén elérhető {local} és az újabb {english} alkalmazandó.",
  bg: "До {{EFFECTIVE}} се прилагат {local} на Вашия език и по-новата {english}.",
  sk: "Do {{EFFECTIVE}} platia {local} vo vašom jazyku a novšia {english}.",
  fi: "{{EFFECTIVE}} asti sovelletaan omalla kielelläsi olevaa {local} ja uudempaa {english}.",
  hr: "Do {{EFFECTIVE}} primjenjuju se {local} na vašem jeziku i novija {english}.",
  sl: "Do {{EFFECTIVE}} veljata {local} v vašem jeziku in novejša {english}.",
  et: "Kuni {{EFFECTIVE}} kehtivad {local} teie keeles ja uuem {english}.",
  lv: "Līdz {{EFFECTIVE}} ir spēkā {local} jūsu valodā un jaunākā {english}.",
  lt: "Iki {{EFFECTIVE}} taikoma {local} jūsų kalba ir naujesnė {english}.",
  mt: "Sa {{EFFECTIVE}}, japplikaw il-{local} bil-lingwa tiegħek u l-{english} aktar ġdida.",
  nb: "Frem til {{EFFECTIVE}} gjelder {local} på ditt språk og den nyere {english}.",
  is: "Til {{EFFECTIVE}} gilda {local} á þínu tungumáli og nýrri {english}.",
  tr: "{{EFFECTIVE}} tarihine kadar dilinizdeki {local} ve daha yeni {english} geçerlidir.",
  sq: "Deri më {{EFFECTIVE}}, zbatohen {local} në gjuhën tuaj dhe {english} më e re.",
  sr: "До {{EFFECTIVE}} примењују се {local} на вашем језику и новија {english}.",
  bs: "Do {{EFFECTIVE}} primjenjuju se {local} na vašem jeziku i novija {english}.",
  mk: "До {{EFFECTIVE}} се применуваат {local} на вашиот јазик и поновата {english}.",
  uk: "До {{EFFECTIVE}} застосовуються {local} вашою мовою та новіша {english}.",
  hi: "{{EFFECTIVE}} तक आपकी भाषा में {local} और नई {english} लागू रहेंगी।",
};

const PRIVACY_ENGLISH_27: Record<string, string> = {
  ca: "Política de privadesa 2.7 en anglès",
  fr: "Politique de confidentialité 2.7 en anglais",
  it: "Informativa sulla privacy 2.7 in inglese",
  ro: "Politica de confidențialitate 2.7 în engleză",
  da: "Privatlivspolitik 2.7 på engelsk",
  de: "Datenschutzerklärung 2.7 auf Englisch",
  nl: "Privacyverklaring 2.7 in het Engels",
  pl: "Polityka prywatności 2.7 w języku angielskim",
  sv: "Integritetspolicy 2.7 på engelska",
  cs: "Zásady ochrany osobních údajů 2.7 v angličtině",
  el: "Πολιτική απορρήτου 2.7 στα αγγλικά",
  hu: "Adatvédelmi tájékoztató 2.7 angolul",
  bg: "Политика за поверителност 2.7 на английски",
  sk: "Zásady ochrany osobných údajov 2.7 v angličtine",
  fi: "Tietosuojaseloste 2.7 englanniksi",
  hr: "Politika privatnosti 2.7 na engleskom",
  sl: "Politika zasebnosti 2.7 v angleščini",
  et: "Privaatsuspoliitika 2.7 inglise keeles",
  lv: "Privātuma politika 2.7 angļu valodā",
  lt: "Privatumo politika 2.7 anglų kalba",
  mt: "Politika tal-Privatezza 2.7 bl-Ingliż",
  nb: "Personvernerklæring 2.7 på engelsk",
  is: "Persónuverndarstefna 2.7 á ensku",
  tr: "İngilizce Gizlilik Politikası 2.7",
  sq: "Politika e Privatësisë 2.7 në anglisht",
  sr: "Политика приватности 2.7 на енглеском",
  bs: "Politika privatnosti 2.7 na engleskom",
  mk: "Политика за приватност 2.7 на англиски",
  uk: "Політика конфіденційності 2.7 англійською",
  hi: "अंग्रेज़ी में गोपनीयता नीति 2.7",
};

function link(href: string, label: string): string {
  return `<a href="${href}">${label}</a>`;
}

function notice(lang: string, href: string, label: string): string {
  const template = UNTIL[lang];
  if (!template) throw new Error(`Missing pending-notice text for ${lang}`);
  return applyLegalDates(`<p>${template.replace("{link}", link(href, label))}</p>`);
}

export function termsPendingNotice(lang: string): string {
  return notice(lang, previousTermsHref(lang), TERMS_LABEL[lang]);
}

export function privacyPendingNotice(lang: string): string {
  const version = previousPrivacyVersion(lang);
  const local = link(previousPrivacyHref(lang), `${PRIVACY_LABEL[lang]} ${version}`);
  if (version === "2.7") {
    const template = PRIVACY_UNTIL_27[lang];
    if (!template) throw new Error(`Missing privacy notice text for ${lang}`);
    return applyLegalDates(`<p>${template.replace("{link}", local)}</p>`);
  }
  const template = PRIVACY_UNTIL_26[lang];
  const englishLabel = PRIVACY_ENGLISH_27[lang];
  if (!template || !englishLabel) throw new Error(`Missing privacy notice text for ${lang}`);
  const english = link("/privacy/2.7", englishLabel);
  return applyLegalDates(`<p>${template.replace("{local}", local).replace("{english}", english)}</p>`);
}
