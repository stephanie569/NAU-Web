import { NextResponse } from "next/server";
import { PRODUCT_ACCESS_COOKIE, absoluteProductUrl } from "@/lib/product-access";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const response = NextResponse.redirect(absoluteProductUrl(request, "/product/unlock"), 303);
  response.cookies.set(PRODUCT_ACCESS_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
