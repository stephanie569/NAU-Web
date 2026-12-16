"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const trail: string[] = [];

export function MoodboardBack({ fallback }: { fallback: string }) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (trail[trail.length - 1] !== pathname) trail.push(pathname);
  }, [pathname]);

  function goBack() {
    if (trail[trail.length - 1] === pathname) trail.pop();
    const previous = trail[trail.length - 1];
    if (previous && previous !== pathname) {
      router.push(previous);
      return;
    }
    router.push(fallback);
  }

  return (
    <button
      type="button"
      onClick={goBack}
      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold tracking-[-0.03em] text-[#1c1c1c] shadow-[0_8px_30px_rgba(10,10,10,0.06)]"
    >
      <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
        <path d="M7.4 2.2 3.2 6l4.2 3.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Back
    </button>
  );
}
