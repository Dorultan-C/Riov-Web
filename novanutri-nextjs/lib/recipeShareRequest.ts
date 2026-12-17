import { cookies, headers } from "next/headers";
import { SITE_LANG_COOKIE, type SiteLang } from "@/lib/i18n/locales";
import { SHARE_LANG_HEADER, resolveShareLang } from "@/lib/recipeShare";

export function firstQueryValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Page language: `?lang=` when it is a site language, else the cookie, else English. */
export async function readShareLang(queryLang?: string): Promise<SiteLang> {
  const headerLang = (await headers()).get(SHARE_LANG_HEADER) ?? undefined;
  const cookieLang = (await cookies()).get(SITE_LANG_COOKIE)?.value;
  return resolveShareLang(queryLang ?? headerLang, cookieLang);
}
