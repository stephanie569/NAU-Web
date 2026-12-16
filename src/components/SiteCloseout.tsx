"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/Footer";
import { PageBottomCTA } from "@/components/PageBottomCTA";

/** CTA + footer as one dark closeout that fills a viewport. */
export function SiteCloseout() {
  const pathname = usePathname();
  if (pathname === "/product" || pathname.startsWith("/product/")) return null;

  const hideCta =
    pathname === "/" ||
    pathname === "/contact" ||
    pathname === "/studio" ||
    pathname === "/films" ||
    pathname.startsWith("/legal");

  return (
    <div
      className={
        hideCta
          ? "bg-[#0a0a0a]"
          : "flex min-h-[calc(100svh-61px)] flex-col bg-[#0a0a0a]"
      }
    >
      {!hideCta ? <PageBottomCTA /> : null}
      <Footer />
    </div>
  );
}
