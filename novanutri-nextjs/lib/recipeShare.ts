import { SITE_ORIGIN } from "./privacy.ts";
import { DEFAULT_SITE_LANG, isSiteLang, type SiteLang } from "./i18n/locales.ts";

/** Public recipe ids. Blocks path tricks such as slashes and dots. */
const RECIPE_ID = /^[A-Za-z0-9_-]{1,64}$/;

export const RECIPE_PREVIEW_REVALIDATE_SECONDS = 600;

/**
 * Query language forwarded into the `/r` layout so `<html lang>` matches `?lang=`.
 * The proxy only copies a value that is already one of the site languages.
 */
export const SHARE_LANG_HEADER = "x-riov-share-lang";

export type PublicRecipeIngredient = {
  quantity?: number;
  unit?: string;
  name: string;
};

export type PublicRecipeStep = {
  stepNumber: number;
  title: string;
  text: string;
};

/**
 * Fields the public preview may render. `authorId`, `sourceUrl` and `status`
 * are never copied onto this object.
 */
export type PublicRecipePreview = {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  baseServings?: number;
  timeMinutes?: number;
  ingredients: PublicRecipeIngredient[];
  firstSteps: PublicRecipeStep[];
  estimatedCostEur?: number;
  lang: SiteLang;
};

export function isSharedRecipeId(id: unknown): id is string {
  return typeof id === "string" && RECIPE_ID.test(id);
}

/** `?lang=` when it is a site language, otherwise the `riov_lang` cookie, otherwise English. */
export function resolveShareLang(queryLang: string | undefined, cookieLang: string | undefined): SiteLang {
  const query = queryLang?.trim().toLowerCase();
  if (isSiteLang(query)) return query;
  const cookie = cookieLang?.trim().toLowerCase();
  if (isSiteLang(cookie)) return cookie;
  return DEFAULT_SITE_LANG;
}

export function recipeShareCanonical(id: string): string {
  return `${SITE_ORIGIN}/r/${encodeURIComponent(id)}`;
}

/** Same https link the app opens. `from=shared-recipe` is the sign-up source label. */
export function openInRiovUrl(id: string): string {
  return `${recipeShareCanonical(id)}?from=shared-recipe`;
}

/** First ~150 characters of the description, for Open Graph and Twitter. */
export function recipeShareDescription(description: string): string {
  const flat = description.replace(/\s+/g, " ").trim();
  if (flat.length <= 150) return flat;
  return flat.slice(0, 150).trimEnd();
}

export function formatRecipeEuro(amount: number): string {
  const text = amount.toFixed(2);
  const body = text.endsWith(".00") ? text.slice(0, -3) : text;
  return `€${body}`;
}

export function fillShareText(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(n|amount)\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : String(value);
  });
}

export function firestoreRecipeUrl(projectId: string, id: string, apiKey: string): string {
  const project = encodeURIComponent(projectId);
  const docId = encodeURIComponent(id);
  const key = encodeURIComponent(apiKey);
  return `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/recipes/${docId}?key=${key}`;
}

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  nullValue?: null;
  timestampValue?: string;
  mapValue?: { fields?: Record<string, FirestoreValue> };
  arrayValue?: { values?: FirestoreValue[] };
};

const FIRESTORE_VALUE_KEYS = [
  "stringValue",
  "integerValue",
  "doubleValue",
  "booleanValue",
  "nullValue",
  "timestampValue",
  "mapValue",
  "arrayValue",
  "bytesValue",
  "referenceValue",
  "geoPointValue",
] as const;

function isFirestoreValue(value: unknown): value is FirestoreValue {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return FIRESTORE_VALUE_KEYS.some((key) => key in value);
}

function decodeFirestoreValue(value: FirestoreValue): unknown {
  if ("nullValue" in value) return null;
  if (typeof value.stringValue === "string") return value.stringValue;
  if (typeof value.booleanValue === "boolean") return value.booleanValue;
  if (typeof value.doubleValue === "number") return value.doubleValue;
  if (typeof value.integerValue === "string") {
    const parsed = Number(value.integerValue);
    return Number.isSafeInteger(parsed) ? parsed : undefined;
  }
  if (typeof value.timestampValue === "string") return value.timestampValue;
  if (value.mapValue?.fields) {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value.mapValue.fields)) {
      const child = value.mapValue.fields[key];
      if (isFirestoreValue(child)) out[key] = decodeFirestoreValue(child);
    }
    return out;
  }
  if (value.arrayValue) {
    return (value.arrayValue.values ?? []).map((child) => (isFirestoreValue(child) ? decodeFirestoreValue(child) : undefined));
  }
  return undefined;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

/** REST documents (`{ fields }`) become plain objects. Plain recipe objects pass through. */
function plainRecipe(source: unknown): Record<string, unknown> | null {
  const record = asRecord(source);
  if (!record) return null;
  const fields = asRecord(record.fields);
  if (!fields) return record;
  const first = Object.values(fields)[0];
  if (!isFirestoreValue(first) && Object.keys(fields).length > 0) return record;
  const decoded: Record<string, unknown> = {};
  for (const key of Object.keys(fields)) {
    const value = fields[key];
    if (isFirestoreValue(value)) decoded[key] = decodeFirestoreValue(value);
  }
  return decoded;
}

function trimmed(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function wholeMinutes(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 100000) return undefined;
  return Math.round(value);
}

/**
 * Total time when prep and cook are both set (prep + cook + passive).
 * Otherwise the stored total (`prepTimeMinutes`), then whichever single part is set.
 */
function recipeTimeMinutes(recipe: Record<string, unknown>): number | undefined {
  const prep = wholeMinutes(recipe.prepMinutes);
  const cook = wholeMinutes(recipe.cookMinutes);
  if (prep !== undefined && cook !== undefined) {
    const total = prep + cook + (wholeMinutes(recipe.passiveMinutes) ?? 0);
    return total > 0 ? total : undefined;
  }
  const legacy = wholeMinutes(recipe.prepTimeMinutes);
  if (legacy !== undefined && legacy > 0) return legacy;
  if (prep !== undefined && prep > 0) return prep;
  if (cook !== undefined && cook > 0) return cook;
  return undefined;
}

function positiveNumber(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return undefined;
  return value;
}

function httpsUrl(value: string): string | undefined {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? value : undefined;
  } catch {
    return undefined;
  }
}

function imageUrlOf(recipe: Record<string, unknown>): string | undefined {
  const image = asRecord(recipe.image);
  const url = trimmed(image?.url);
  return url ? httpsUrl(url) : undefined;
}

function translationPack(recipe: Record<string, unknown>, lang: SiteLang): Record<string, unknown> | null {
  if (!isSiteLang(lang)) return null;
  const translations = asRecord(recipe.translations);
  if (!translations) return null;
  if (lang === "es-us") {
    return asRecord(translations["es-US"]) ?? asRecord(translations["es-us"]) ?? asRecord(translations["es"]);
  }
  return asRecord(translations[lang]);
}

function stepNumberOf(step: Record<string, unknown> | null, fallback: number): number {
  const value = step ? wholeMinutes(step.stepNumber) : undefined;
  return value !== undefined && value > 0 ? value : fallback;
}

function translatedStep(steps: unknown[], root: Record<string, unknown> | null, index: number): Record<string, unknown> | null {
  const rootNumber = root ? wholeMinutes(root.stepNumber) : undefined;
  if (rootNumber !== undefined && rootNumber > 0) {
    for (const step of steps) {
      const record = asRecord(step);
      if (record && wholeMinutes(record.stepNumber) === rootNumber) return record;
    }
  }
  return asRecord(steps[index]);
}

function nonNegativeNumber(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return undefined;
  return value;
}

function mapIngredients(value: unknown): PublicRecipeIngredient[] {
  if (!Array.isArray(value)) return [];
  const ingredients: PublicRecipeIngredient[] = [];
  for (const entry of value) {
    const row = asRecord(entry);
    const name = trimmed(row?.name);
    if (!name) continue;
    const ingredient: PublicRecipeIngredient = { name };
    const quantity = nonNegativeNumber(row?.quantity);
    if (quantity !== undefined) ingredient.quantity = quantity;
    const unit = trimmed(row?.unit);
    if (unit) ingredient.unit = unit;
    ingredients.push(ingredient);
  }
  return ingredients;
}

function mapSteps(recipe: Record<string, unknown>, pack: Record<string, unknown> | null): PublicRecipeStep[] {
  const rootSteps = Array.isArray(recipe.instructions) ? recipe.instructions.slice(0, 3) : [];
  const translated = pack && Array.isArray(pack.instructions) ? pack.instructions : [];
  const steps: PublicRecipeStep[] = [];
  rootSteps.forEach((entry, index) => {
    const root = asRecord(entry);
    const translatedRow = translatedStep(translated, root, index);
    const title = trimmed(translatedRow?.title) || trimmed(root?.title);
    const translatedText = trimmed(translatedRow?.text);
    const text = translatedText || trimmed(root?.text) || trimmed(root?.description);
    if (!title && !text) return;
    steps.push({ stepNumber: stepNumberOf(root, index + 1), title, text });
  });
  return steps;
}

/**
 * Returns a public preview only when `status` is exactly `verified`.
 * Anything else (draft, pending, rejected, missing) is the same as no recipe.
 */
export function mapVerifiedRecipePreview(source: unknown, id: string, lang: SiteLang): PublicRecipePreview | null {
  if (!isSharedRecipeId(id) || !isSiteLang(lang)) return null;
  const recipe = plainRecipe(source);
  if (!recipe || recipe.status !== "verified") return null;
  const pack = translationPack(recipe, lang);
  const name = trimmed(pack?.name) || trimmed(recipe.name);
  const description = trimmed(pack?.description) || trimmed(recipe.description);
  const imageUrl = imageUrlOf(recipe);
  const baseServings = positiveNumber(recipe.baseServings);
  const timeMinutes = recipeTimeMinutes(recipe);
  const estimatedCostEur = positiveNumber(recipe.estimatedCost);
  const preview: PublicRecipePreview = {
    id,
    name,
    description,
    ingredients: mapIngredients(recipe.ingredients),
    firstSteps: mapSteps(recipe, pack),
    lang,
  };
  if (imageUrl) preview.imageUrl = imageUrl;
  if (baseServings !== undefined) preview.baseServings = baseServings;
  if (timeMinutes !== undefined) preview.timeMinutes = timeMinutes;
  if (estimatedCostEur !== undefined) preview.estimatedCostEur = estimatedCostEur;
  return preview;
}

export async function fetchVerifiedRecipePreview(id: string, lang: SiteLang): Promise<PublicRecipePreview | null> {
  if (!isSharedRecipeId(id)) return null;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!projectId || !apiKey) {
    throw new Error("Recipe preview needs NEXT_PUBLIC_FIREBASE_PROJECT_ID and NEXT_PUBLIC_FIREBASE_API_KEY.");
  }
  const response = await fetch(firestoreRecipeUrl(projectId, id, apiKey), {
    next: { revalidate: RECIPE_PREVIEW_REVALIDATE_SECONDS },
  });
  if (response.status === 403 || response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Recipe preview read failed (${response.status}).`);
  }
  const body: unknown = await response.json();
  return mapVerifiedRecipePreview(body, id, lang);
}
