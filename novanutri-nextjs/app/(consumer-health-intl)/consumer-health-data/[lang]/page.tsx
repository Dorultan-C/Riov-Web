import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ConsumerHealthPolicyView from "@/components/ConsumerHealthPolicyView";
import {
  TRANSLATED_LANGS,
  consumerHealthAlternates,
  consumerHealthHref,
  getConsumerHealthLocale,
  type TranslatedLang,
} from "@/content/consumer-health-helpers";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return TRANSLATED_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = getConsumerHealthLocale(lang);
  if (!locale || !(TRANSLATED_LANGS as readonly string[]).includes(lang)) {
    return {};
  }
  return pageMetadata({
    title: `${locale.title} | Riov`,
    description: locale.policyTitle,
    path: consumerHealthHref(locale),
    lang: locale.lang,
    languages: consumerHealthAlternates(),
  });
}

export default async function ConsumerHealthLangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!(TRANSLATED_LANGS as readonly string[]).includes(lang)) {
    notFound();
  }
  const locale = getConsumerHealthLocale(lang as TranslatedLang);
  if (!locale) notFound();
  return <ConsumerHealthPolicyView locale={locale} />;
}
