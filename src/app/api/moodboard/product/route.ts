import { NextResponse } from "next/server";
import { extractProduct } from "@/lib/extract-product";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { url?: string };
    if (!body.url || typeof body.url !== "string") {
      return NextResponse.json({ error: "Paste a product link." }, { status: 400 });
    }
    const product = await extractProduct(body.url);
    return NextResponse.json(product);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Couldn’t read that product.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
