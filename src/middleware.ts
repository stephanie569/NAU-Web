import { NextResponse, type NextRequest } from "next/server";
import {
  PRODUCT_ACCESS_COOKIE,
  getProductAccessSigningSecret,
  verifyAccessToken,
} from "@/lib/product-access";

function isUnlockPath(pathname: string): boolean {
  return pathname === "/product/unlock";
}

function isApiPath(pathname: string): boolean {
  return pathname.startsWith("/api/");
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isUnlockPath(pathname)) {
    return NextResponse.next();
  }

  const secret = getProductAccessSigningSecret();
  const token = request.cookies.get(PRODUCT_ACCESS_COOKIE)?.value;
  const allowed = await verifyAccessToken(token, secret);

  if (allowed) {
    return NextResponse.next();
  }

  if (isApiPath(pathname)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const unlockUrl = request.nextUrl.clone();
  unlockUrl.pathname = "/product/unlock";
  unlockUrl.search = "";
  unlockUrl.searchParams.set("next", `${pathname}${request.nextUrl.search}`);
  return NextResponse.redirect(unlockUrl);
}

export const config = {
  matcher: ["/product", "/product/:path*", "/api/moodboard/:path*"],
};
