import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrivacyPolicyView from "@/components/PrivacyPolicyView";
import { TRANSLATED_LANGS, getPrivacyLocale } from "@/content/privacy-previous";
import { previousPrivacyHref, previousPrivacyVersion } from "@/content/legal-notices";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return TRANSLATED_LANGS.filter((lang) => previousPrivacyVersion(lang) === "2.6").map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = getPrivacyLocale(lang);
  if (!locale || previousPrivacyVersion(lang) !== "2.6") {
    return {};
  }
  return pageMetadata({
    title: `${locale.title} 2.6 | Riov`,
    description: locale.policyTitle,
    path: previousPrivacyHref(locale.lang),
    lang: locale.lang,
  });
}

export default async function Privacy26LangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (previousPrivacyVersion(lang) !== "2.6") {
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
