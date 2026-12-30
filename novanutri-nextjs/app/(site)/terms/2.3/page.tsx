import type { Metadata } from "next";
import TermsView from "@/components/TermsView";
import { getTermsLocale } from "@/content/terms-2.3";
import { previousTermsHref } from "@/content/legal-notices";
import { pageMetadata } from "@/lib/seo";

const locale = getTermsLocale("en")!;

export const metadata: Metadata = pageMetadata({
  title: `${locale.title} 2.3 | Riov`,
  description: locale.termsTitle,
  path: "/terms/2.3",
  lang: locale.htmlLang,
});

export default function Terms23Page() {
  return (
    <TermsView
      locale={locale}
      hrefFor={(item) => previousTermsHref(item.lang)}
    />
  );
}
