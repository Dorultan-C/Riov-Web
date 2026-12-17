import type { Metadata } from "next";
import { RecipeUnavailable } from "@/components/RecipeShareView";
import { readShareLang } from "@/lib/recipeShareRequest";

export const metadata: Metadata = {
  title: "Riov",
  robots: { index: false, follow: false },
};

export default async function RecipeNotAvailable() {
  const lang = await readShareLang();
  return <RecipeUnavailable lang={lang} />;
}
