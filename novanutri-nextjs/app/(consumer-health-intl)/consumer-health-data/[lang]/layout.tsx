import AppShell from "@/components/AppShell";
import { TRANSLATED_LANGS, getConsumerHealthLocale } from "@/content/consumer-health-helpers";

// Root layout for the translated Consumer Health Data pages, so <html lang> matches the document language.
export default async function ConsumerHealthLangRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const htmlLang = (TRANSLATED_LANGS as readonly string[]).includes(lang)
    ? getConsumerHealthLocale(lang)?.htmlLang ?? "en"
    : "en";
  return <AppShell htmlLang={htmlLang}>{children}</AppShell>;
}
