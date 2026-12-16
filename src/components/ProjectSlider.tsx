"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function ProjectSlider({ children }: { children: ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function update() {
    const el = scroller.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }

  useEffect(() => {
    update();
    const el = scroller.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function move(direction: number) {
    const el = scroller.current;
    const card = el?.querySelector("[data-slide]");
    if (!el || !card) return;
    const gap = 12;
    el.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: "smooth" });
  }

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[15px] font-semibold tracking-[-0.03em]">Upcoming projects</h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous projects"
            disabled={atStart}
            onClick={() => move(-1)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[18px] text-[#1c1c1c] shadow-[0_8px_30px_rgba(10,10,10,0.06)] disabled:opacity-30"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next projects"
            disabled={atEnd}
            onClick={() => move(1)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[18px] text-[#1c1c1c] shadow-[0_8px_30px_rgba(10,10,10,0.06)] disabled:opacity-30"
          >
            ›
          </button>
        </div>
      </div>
      <div
        ref={scroller}
        className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Array.isArray(children)
          ? children.map((child, index) => (
              <div key={index} data-slide className="w-full shrink-0 snap-start sm:w-[calc((100%-1.5rem)/3)]">
                {child}
              </div>
            ))
          : children}
      </div>
    </div>
  );
}
