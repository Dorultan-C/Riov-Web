import RootShell from "@/components/RootShell";
import { dirFor, htmlLangFor } from "@/lib/i18n/locales";
import { readShareLang } from "@/lib/recipeShareRequest";

export default async function RecipeShareLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await readShareLang();
  return (
    <RootShell lang={htmlLangFor(lang)} dir={dirFor(lang)}>
      {children}
    </RootShell>
  );
}
