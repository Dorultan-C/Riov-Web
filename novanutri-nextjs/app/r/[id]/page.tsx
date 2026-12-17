import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { RecipeSharePreview } from "@/components/RecipeShareView";
import { OG_IMAGE_HEIGHT, OG_IMAGE_PATH, OG_IMAGE_WIDTH, SITE_ORIGIN } from "@/lib/seo";
import {
  fetchVerifiedRecipePreview,
  isSharedRecipeId,
  recipeShareCanonical,
  recipeShareDescription,
  type PublicRecipePreview,
} from "@/lib/recipeShare";
import { firstQueryValue, readShareLang } from "@/lib/recipeShareRequest";

export const revalidate = 600;

const loadRecipe = cache(fetchVerifiedRecipePreview);

function unavailableMetadata(): Metadata {
  return {
    title: "Riov",
    robots: { index: false, follow: false },
  };
}

function recipeMetadata(preview: PublicRecipePreview): Metadata {
  const title = preview.name || "Riov";
  const description = recipeShareDescription(preview.description) || title;
  const url = recipeShareCanonical(preview.id);
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: "Riov",
      title,
      description,
      images: preview.imageUrl
        ? [{ url: preview.imageUrl, alt: title }]
        : [{ url: OG_IMAGE_PATH, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: "Riov" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [preview.imageUrl || OG_IMAGE_PATH],
    },
  };
}

type RecipePageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
};

export async function generateMetadata({ params, searchParams }: RecipePageProps): Promise<Metadata> {
  const { id } = await params;
  if (!isSharedRecipeId(id)) return unavailableMetadata();
  const lang = await readShareLang(firstQueryValue((await searchParams).lang));
  const preview = await loadRecipe(id, lang);
  if (!preview) return unavailableMetadata();
  return recipeMetadata(preview);
}

export default async function RecipeSharePage({ params, searchParams }: RecipePageProps) {
  const { id } = await params;
  if (!isSharedRecipeId(id)) notFound();
  const lang = await readShareLang(firstQueryValue((await searchParams).lang));
  const preview = await loadRecipe(id, lang);
  if (!preview) notFound();
  return <RecipeSharePreview preview={preview} />;
}
