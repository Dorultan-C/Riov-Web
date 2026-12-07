import type { ConsumerHealthLocale } from '@/lib/consumerHealth';
import en from './en';
import es from './es';
import esUs from './es-us';

export const CONSUMER_HEALTH_LOCALES: Record<string, ConsumerHealthLocale> = { en, es, 'es-us': esUs };
export const TRANSLATED_LANGS = ['es', 'es-us'] as const;
export type TranslatedLang = (typeof TRANSLATED_LANGS)[number];
export function getConsumerHealthLocale(lang: string): ConsumerHealthLocale | undefined {
  return CONSUMER_HEALTH_LOCALES[lang];
}
