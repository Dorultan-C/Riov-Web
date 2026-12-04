import type { PrivacyLocale } from '@/lib/privacy';
import en from './en';
import es from './es';
import ca from './ca';
import fr from './fr';
import it from './it';
import ro from './ro';
import da from './da';
import de from './de';
import nl from './nl';
import pl from './pl';
import sv from './sv';
import cs from './cs';
import el from './el';

export const PRIVACY_LOCALES: Record<string, PrivacyLocale> = { en, es, ca, fr, it, ro, da, de, nl, pl, sv, cs, el };
export const TRANSLATED_LANGS = ['ca', 'es', 'fr', 'it', 'ro', 'da', 'de', 'nl', 'pl', 'sv', 'cs', 'el'] as const;
export type TranslatedLang = (typeof TRANSLATED_LANGS)[number];
export function getPrivacyLocale(lang: string): PrivacyLocale | undefined {
  return PRIVACY_LOCALES[lang];
}
