import type { Metadata } from "next";
import ConsumerHealthPolicyView from "@/components/ConsumerHealthPolicyView";
import {
  consumerHealthAlternates,
  consumerHealthHref,
  getConsumerHealthLocale,
} from "@/content/consumer-health-helpers";
import { pageMetadata } from "@/lib/seo";

const locale = getConsumerHealthLocale("en")!;

export const metadata: Metadata = pageMetadata({
  title: `${locale.title} | Riov`,
  description: locale.policyTitle,
  path: consumerHealthHref(locale),
  lang: locale.lang,
  languages: consumerHealthAlternates(),
});

export default function ConsumerHealthPage() {
  return <ConsumerHealthPolicyView locale={locale} />;
}
