import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isSiteLang } from "@/lib/i18n/locales";
import { SHARE_LANG_HEADER } from "@/lib/recipeShare";

/**
 * Copies a valid `?lang=` onto the request so the `/r` layout can set `<html lang>`.
 * It does not redirect. `/.well-known` is outside the matcher.
 */
export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  const lang = request.nextUrl.searchParams.get("lang")?.trim().toLowerCase();
  if (isSiteLang(lang)) requestHeaders.set(SHARE_LANG_HEADER, lang);
  else requestHeaders.delete(SHARE_LANG_HEADER);
  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: "/r/:path*",
};
