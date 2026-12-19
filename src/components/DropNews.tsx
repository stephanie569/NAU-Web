"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { DropStory } from "@/lib/drop-news";

const FRESH_FOR = 2 * 24 * 60 * 60 * 1000;
const CARD_SECONDS = 14;
const BADGE_KEY = "nau-news-badge";

function newsIsNew(newest: number) {
  const now = Date.now();
  let seen: { until: number; newest: number; show: boolean } | null = null;
  try {
    const raw = localStorage.getItem(BADGE_KEY);
    seen = raw ? (JSON.parse(raw) as { until: number; newest: number; show: boolean }) : null;
  } catch {
    seen = null;
  }
  if (!seen || now > seen.until) {
    const show = !seen || newest > seen.newest;
    localStorage.setItem(BADGE_KEY, JSON.stringify({ until: now + FRESH_FOR, newest, show }));
    return show;
  }
  return seen.show;
}

function DropCard({ story }: { story: DropStory }) {
  return (
    <a
      href={story.href}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_8px_30px_rgba(10,10,10,0.06)]"
    >
      <span className="relative block h-[132px] shrink-0 overflow-hidden bg-[#ececec]">
        {story.image ? (
          <Image
            src={story.image}
            alt=""
            fill
            unoptimized
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 46vw, 22vw"
          />
        ) : (
          <span
            className={`flex h-full items-end p-3 leading-[1.05] font-semibold tracking-[-0.04em] ${
              story.tile ? "bg-[#1c1c1c] text-[26px] text-white" : "text-[20px] text-[#1c1c1c]/25"
            }`}
          >
            {story.tile ?? story.market}
          </span>
        )}
        {story.signal ? (
          <span
            className={`absolute top-2.5 left-2.5 rounded-full px-2 py-0.5 text-[10px] font-medium ${
              story.tile && !story.image ? "bg-white text-[#1c1c1c]" : "bg-[#1c1c1c] text-white"
            }`}
          >
            {story.signal}
          </span>
        ) : null}
      </span>
      <span className="flex min-h-0 flex-1 flex-col px-3 pt-2.5 pb-3">
        <span className="block truncate text-[10px] font-semibold tracking-[0.12em] text-[#1c1c1c]/40 uppercase">
          {story.market} · {story.region}
        </span>
        <span className="mt-1 block line-clamp-2 text-[13px] leading-snug font-semibold tracking-[-0.03em]">
          {story.title}
        </span>
        <span className="mt-1 block line-clamp-2 text-[11.5px] leading-snug font-medium tracking-[-0.02em] text-[#1c1c1c]/55">
          {story.pitch}
        </span>
        <span className="mt-auto block truncate pt-1.5 text-[10px] font-medium tracking-[0.04em] text-[#1c1c1c]/40">
          {story.source}
          {story.when ? ` · ${story.when}` : ""}
        </span>
      </span>
    </a>
  );
}

export function DropNews({ stories }: { stories: DropStory[] }) {
  const scroller = useRef<HTMLUListElement>(null);
  const paused = useRef(false);
  const pauseTimer = useRef<number | null>(null);
  const [fresh, setFresh] = useState(false);

  const loop = stories.length > 4;
  const row = loop ? [...stories, ...stories] : stories;

  function hold() {
    paused.current = true;
    if (pauseTimer.current) window.clearTimeout(pauseTimer.current);
    pauseTimer.current = window.setTimeout(() => {
      paused.current = false;
    }, 2800);
  }

  useEffect(() => {
    const newest = stories.reduce((latest, story) => Math.max(latest, story.published || 0), 0);
    setFresh(newsIsNew(newest));
  }, [stories]);

  useEffect(() => {
    const el = scroller.current;
    if (!el || !loop) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = performance.now();
    const tick = (nowStamp: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(nowStamp - last, 48);
      last = nowStamp;
      if (paused.current) return;
      const card = el.querySelector("li");
      if (!card) return;
      const distance = el.scrollWidth / 2;
      if (distance <= el.clientWidth) return;
      const speed = (card.getBoundingClientRect().width + 12) / CARD_SECONDS;
      el.scrollLeft += (speed * dt) / 1000;
      if (el.scrollLeft >= distance) el.scrollLeft -= distance;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [loop, stories.length]);

  function move(direction: number) {
    const el = scroller.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    hold();
    const step = card.getBoundingClientRect().width + 12;
    const distance = loop ? el.scrollWidth / 2 : 0;
    let next = el.scrollLeft + direction * step;
    if (distance > el.clientWidth) {
      if (next < 0) next += distance;
      if (next >= distance) next -= distance;
    }
    el.scrollTo({ left: next, behavior: "smooth" });
  }

  if (!stories.length) return null;

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#1c1c1c]/40 uppercase">
          Deal leads
          {fresh ? (
            <span className="rounded-full bg-[#1c1c1c] px-2 py-0.5 text-[10px] tracking-[0.08em] text-white">New</span>
          ) : null}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous lead"
            onClick={() => move(-1)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[18px] text-[#1c1c1c] shadow-[0_8px_30px_rgba(10,10,10,0.06)]"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next lead"
            onClick={() => move(1)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[18px] text-[#1c1c1c] shadow-[0_8px_30px_rgba(10,10,10,0.06)]"
          >
            ›
          </button>
        </div>
      </div>
      <ul
        ref={scroller}
        onMouseEnter={() => {
          paused.current = true;
        }}
        onMouseLeave={() => {
          paused.current = false;
        }}
        onWheel={hold}
        onPointerDown={hold}
        className="mt-3 flex h-[300px] gap-3 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {row.map((story, index) => (
          <li key={`${story.href}-${index}`} className="h-full w-[78%] shrink-0 sm:w-[calc((100%-0.75rem)/2)] md:w-[calc((100%-2.25rem)/4)]">
            <DropCard story={story} />
          </li>
        ))}
      </ul>
    </div>
  );
}
