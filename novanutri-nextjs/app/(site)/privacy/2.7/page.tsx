import type { Metadata } from "next";
import PrivacyPolicyView from "@/components/PrivacyPolicyView";
import { getPrivacyLocale } from "@/content/privacy-previous";
import { previousPrivacyHref } from "@/content/legal-notices";
import { pageMetadata } from "@/lib/seo";

const locale = getPrivacyLocale("en")!;

export const metadata: Metadata = pageMetadata({
  title: `${locale.title} 2.7 | Riov`,
  description: locale.policyTitle,
  path: "/privacy/2.7",
  lang: locale.htmlLang,
});

export default function Privacy27Page() {
  return (
    <PrivacyPolicyView
      locale={locale}
      hrefFor={(item) => previousPrivacyHref(item.lang)}
    />
  );
}
