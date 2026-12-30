import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrivacyPolicyView from "@/components/PrivacyPolicyView";
import { getPrivacyLocale } from "@/content/privacy-previous";
import { previousPrivacyHref, previousPrivacyVersion } from "@/content/legal-notices";
import { pageMetadata } from "@/lib/seo";

const LANGS = ["es", "es-us", "pt", "ru", "zh"] as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = getPrivacyLocale(lang);
  if (!locale || !(LANGS as readonly string[]).includes(lang) || previousPrivacyVersion(lang) !== "2.7") {
    return {};
  }
  return pageMetadata({
    title: `${locale.title} 2.7 | Riov`,
    description: locale.policyTitle,
    path: previousPrivacyHref(locale.lang),
    lang: locale.lang,
  });
}

export default async function Privacy27LangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!(LANGS as readonly string[]).includes(lang) || previousPrivacyVersion(lang) !== "2.7") {
    notFound();
  }
  const locale = getPrivacyLocale(lang);
  if (!locale) notFound();
  return (
    <PrivacyPolicyView
      locale={locale}
      hrefFor={(item) => previousPrivacyHref(item.lang)}
    />
  );
}
