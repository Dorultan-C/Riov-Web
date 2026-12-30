import AppShell from "@/components/AppShell";
import { getPrivacyLocale } from "@/content/privacy-previous";
import { previousPrivacyVersion } from "@/content/legal-notices";

const LANGS = ["es", "es-us", "pt", "ru", "zh"] as const;

export default async function Privacy27LangRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const htmlLang =
    (LANGS as readonly string[]).includes(lang) && previousPrivacyVersion(lang) === "2.7"
      ? getPrivacyLocale(lang)?.htmlLang ?? "en"
      : "en";
  return <AppShell htmlLang={htmlLang}>{children}</AppShell>;
}
