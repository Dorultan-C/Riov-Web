import type { TermsLocale } from '@/lib/terms';
import en from './en';
import es from './es';
import ca from './ca';
import fr from './fr';
import it from './it';
import ro from './ro';
import da from './da';
import de from './de';
import hu from './hu';
import bg from './bg';
import sk from './sk';
import fi from './fi';
import hr from './hr';
import sl from './sl';
import et from './et';
import lv from './lv';
import lt from './lt';
import nb from './nb';
import tr from './tr';
import sq from './sq';

export const TERMS_LOCALES: Record<string, TermsLocale> = { en, es, ca, fr, it, ro, da, de, hu, bg, sk, fi, hr, sl, et, lv, lt, nb, tr, sq };
export const TRANSLATED_LANGS = ['ca', 'es', 'fr', 'it', 'ro', 'da', 'de', 'hu', 'bg', 'sk', 'fi', 'hr', 'sl', 'et', 'lv', 'lt', 'nb', 'tr', 'sq'] as const;
export type TranslatedLang = (typeof TRANSLATED_LANGS)[number];
export function getTermsLocale(lang: string): TermsLocale | undefined {
  return TERMS_LOCALES[lang];
}
