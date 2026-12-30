import AppShell from "@/components/AppShell";
import { TRANSLATED_LANGS, getTermsLocale } from "@/content/terms-2.3";

export default async function Terms23LangRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const htmlLang = (TRANSLATED_LANGS as readonly string[]).includes(lang)
    ? getTermsLocale(lang)?.htmlLang ?? "en"
    : "en";
  return <AppShell htmlLang={htmlLang}>{children}</AppShell>;
}
