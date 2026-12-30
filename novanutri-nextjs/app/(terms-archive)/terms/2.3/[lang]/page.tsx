import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TermsView from "@/components/TermsView";
import {
  TRANSLATED_LANGS,
  getTermsLocale,
  type TranslatedLang,
} from "@/content/terms-2.3";
import { previousTermsHref } from "@/content/legal-notices";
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
  const locale = getTermsLocale(lang);
  if (!locale || !(TRANSLATED_LANGS as readonly string[]).includes(lang)) {
    return {};
  }
  return pageMetadata({
    title: `${locale.title} 2.3 | Riov`,
    description: locale.termsTitle,
    path: previousTermsHref(locale.lang),
    lang: locale.lang,
  });
}

export default async function Terms23LangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!(TRANSLATED_LANGS as readonly string[]).includes(lang)) {
    notFound();
  }
  const locale = getTermsLocale(lang as TranslatedLang);
  if (!locale) notFound();
  return (
    <TermsView
      locale={locale}
      hrefFor={(item) => previousTermsHref(item.lang)}
    />
  );
}
