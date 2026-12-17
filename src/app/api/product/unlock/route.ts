import { NextResponse } from "next/server";
import {
  PRODUCT_ACCESS_COOKIE,
  PRODUCT_ACCESS_MAX_AGE_SEC,
  absoluteProductUrl,
  createAccessToken,
  getProductAccessPassword,
  getProductAccessSigningSecret,
  passwordsMatch,
  safeProductNextPath,
} from "@/lib/product-access";

export const dynamic = "force-dynamic";

function unlockRedirect(request: Request, nextPath: string, error?: string) {
  const url = absoluteProductUrl(request, "/product/unlock");
  if (nextPath && nextPath !== "/product") {
    url.searchParams.set("next", nextPath);
  }
  if (error) url.searchParams.set("error", error);
  return NextResponse.redirect(url, 303);
}

export async function POST(request: Request) {
  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  const nextPath = safeProductNextPath(String(form.get("next") ?? "/product"));

  const expected = getProductAccessPassword();
  const secret = getProductAccessSigningSecret();

  if (!expected || !secret) {
    return unlockRedirect(request, nextPath, "config");
  }

  const ok = await passwordsMatch(password, expected);
  if (!ok) {
    return unlockRedirect(request, nextPath, "1");
  }

  const token = await createAccessToken(secret);
  const response = NextResponse.redirect(absoluteProductUrl(request, nextPath), 303);
  response.cookies.set(PRODUCT_ACCESS_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: PRODUCT_ACCESS_MAX_AGE_SEC,
  });
  return response;
}
