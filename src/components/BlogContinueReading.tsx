"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { EssayCard } from "@/components/EssayCard";
import type { BlogPost } from "@/lib/blog-types";

type Props = {
  related: BlogPost[];
};

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function SlideArrow({
  direction,
  onClick,
  disabled,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Previous essay" : "Next essay"}
      className="flex h-10 w-10 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-foreground/40 disabled:pointer-events-none disabled:opacity-30"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden
        className={direction === "prev" ? "rotate-180" : undefined}
      >
        <path
          d="M6 3.5L10.5 8L6 12.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export function BlogContinueReading({ related }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback(() => {
    const node = scrollerRef.current;
    if (!node) return;

    const maxScroll = node.scrollWidth - node.clientWidth;
    setCanScrollPrev(node.scrollLeft > 8);
    setCanScrollNext(node.scrollLeft < maxScroll - 8);

    const children = Array.from(node.children) as HTMLElement[];
    if (children.length === 0) return;

    let closest = 0;
    let closestDist = Number.POSITIVE_INFINITY;
    children.forEach((child, index) => {
      const dist = Math.abs(child.offsetLeft - node.scrollLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closest = index;
      }
    });
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;

    updateScrollState();
    node.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      node.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, related.length]);

  const scrollToIndex = useCallback((index: number) => {
    const node = scrollerRef.current;
    if (!node) return;
    const child = node.children[index] as HTMLElement | undefined;
    if (!child) return;
    node.scrollTo({
      left: child.offsetLeft,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, []);

  const goPrev = useCallback(() => {
    scrollToIndex(Math.max(activeIndex - 1, 0));
  }, [activeIndex, scrollToIndex]);

  const goNext = useCallback(() => {
    scrollToIndex(Math.min(activeIndex + 1, related.length - 1));
  }, [activeIndex, related.length, scrollToIndex]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "Home") {
      event.preventDefault();
      scrollToIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      scrollToIndex(related.length - 1);
    }
  };

  if (related.length === 0) return null;

  const showControls = related.length > 1;

  return (
    <div className="mt-20 border-t border-border pt-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted">
            Continue reading
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-[1.75rem]">
            If this was useful, read this next
          </h2>
          <p className="mt-3 max-w-xl text-muted leading-relaxed">
            {related.length > 1
              ? "Related essays from the same thread."
              : "A complementary essay from the same thread."}
          </p>
        </div>

        {showControls && (
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <SlideArrow
              direction="prev"
              onClick={goPrev}
              disabled={!canScrollPrev}
            />
            <SlideArrow
              direction="next"
              onClick={goNext}
              disabled={!canScrollNext}
            />
          </div>
        )}
      </div>

      <div
        className="mt-10"
        role="region"
        aria-roledescription="carousel"
        aria-label="Related essays"
        onKeyDown={onKeyDown}
      >
        <div
          ref={scrollerRef}
          tabIndex={showControls ? 0 : undefined}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 outline-none focus-visible:ring-2 focus-visible:ring-foreground/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background [-ms-overflow-style:none] [scrollbar-width:none] motion-reduce:scroll-auto sm:gap-4 [&::-webkit-scrollbar]:hidden"
          aria-live="polite"
        >
          {related.map((post) => (
            <div
              key={post.slug}
              className="w-[min(88%,20rem)] shrink-0 snap-start sm:w-[min(70%,22rem)] md:w-[min(48%,24rem)]"
            >
              <EssayCard
                post={post}
                sizes="(max-width: 640px) 88vw, (max-width: 768px) 70vw, 384px"
              />
            </div>
          ))}
        </div>

        {showControls && (
          <div className="mt-5 flex items-center justify-between gap-4 sm:justify-start">
            <div className="flex items-center gap-2 sm:hidden">
              <SlideArrow
                direction="prev"
                onClick={goPrev}
                disabled={!canScrollPrev}
              />
              <SlideArrow
                direction="next"
                onClick={goNext}
                disabled={!canScrollNext}
              />
            </div>
            <p className="text-[13px] text-muted" aria-atomic="true">
              {activeIndex + 1} / {related.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
