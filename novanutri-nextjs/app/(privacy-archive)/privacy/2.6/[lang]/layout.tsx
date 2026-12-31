import AppShell from "@/components/AppShell";
import { getPrivacyLocale } from "@/content/privacy-previous";
import { previousPrivacyVersion } from "@/content/legal-notices";

export default async function Privacy26LangRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const htmlLang =
    previousPrivacyVersion(lang) === "2.6"
      ? getPrivacyLocale(lang)?.htmlLang ?? "en"
      : "en";
  return <AppShell htmlLang={htmlLang}>{children}</AppShell>;
}
