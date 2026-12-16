"use client";

import { useRef, useState } from "react";
import { MinimiseIcon, useParkedTab } from "@/components/ParkedTabs";
import { SERIES_GUIDES, type GuideBlock } from "@/lib/series-guides";

function GuideIcon({ id }: { id: string }) {
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
      {id === "pick" ? (
        <>
          <circle cx="8" cy="8" r="5.2" {...stroke} />
          <path d="M5.5 8.1 7.2 9.8 10.7 6.2" {...stroke} />
        </>
      ) : null}
      {id === "journey" ? (
        <>
          <circle cx="3.4" cy="11.8" r="1.35" fill="currentColor" />
          <circle cx="12.6" cy="4.2" r="1.35" fill="currentColor" />
          <path d="M4.6 10.8c1.5-3.4 4.2-1.6 6.6-5.4" {...stroke} />
        </>
      ) : null}
      {id === "perspective" ? (
        <>
          <path d="M1.6 8s2.5-3.5 6.4-3.5S14.4 8 14.4 8s-2.5 3.5-6.4 3.5S1.6 8 1.6 8Z" {...stroke} />
          <circle cx="8" cy="8" r="1.55" {...stroke} />
        </>
      ) : null}
      {id === "titles" ? (
        <>
          <path d="M3.1 12.6 6.7 3.2h1.1l3.6 9.4" {...stroke} />
          <path d="M4.5 9.5h5.5" {...stroke} />
        </>
      ) : null}
      {id === "identity" ? (
        <>
          <circle cx="5.1" cy="6.2" r="2.15" fill="currentColor" />
          <circle cx="10.7" cy="5.5" r="1.7" fill="currentColor" opacity="0.55" />
          <circle cx="8.2" cy="10.6" r="1.9" fill="currentColor" opacity="0.78" />
        </>
      ) : null}
      {id === "reel" ? (
        <>
          <rect x="1.8" y="3.3" width="8.6" height="9.4" rx="1.3" {...stroke} />
          <path d="M12.2 8h2.5" {...stroke} />
          <path d="M13.2 6.5 14.8 8l-1.6 1.5" {...stroke} />
        </>
      ) : null}
      {id === "next" ? (
        <>
          <path d="M13.1 8a5.1 5.1 0 1 1-1.5-3.6" {...stroke} />
          <path d="M12.2 2.2v2.9H9.3" {...stroke} />
        </>
      ) : null}
    </svg>
  );
}

function Block({ block }: { block: GuideBlock }) {
  if (block.type === "h") {
    return <h3 className="mt-4 text-[13px] font-semibold tracking-[-0.03em] first:mt-0">{block.text}</h3>;
  }
  if (block.type === "p") {
    return <p className="mt-1.5 text-[13px] leading-snug font-medium text-[#1c1c1c]/75">{block.text}</p>;
  }
  if (block.type === "ul" || block.type === "ol") {
    const Tag = block.type;
    return (
      <Tag className={`mt-2 space-y-1.5 pl-4 text-[13px] leading-snug font-medium text-[#1c1c1c]/75 ${block.type === "ol" ? "list-decimal" : "list-disc"}`}>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </Tag>
    );
  }
  if (block.type === "names") {
    return (
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {block.items.map((item) => (
          <li key={item} className="rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-[#1c1c1c]/75">
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
      {block.items.map((item) => (
        <li key={`${item.name}-${item.hex}-${item.feel}`} className="flex items-center gap-2 rounded-[12px] bg-white px-2.5 py-2">
          <span className="h-5 w-5 shrink-0 rounded-full border border-black/10" style={{ background: item.hex }} />
          <span className="min-w-0">
            <span className="block text-[12px] font-semibold tracking-[-0.03em]">
              {item.name} <span className="font-medium text-[#1c1c1c]/40">{item.hex}</span>
            </span>
            <span className="block text-[11px] leading-snug font-medium text-[#1c1c1c]/55">{item.feel}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function SeriesGuides() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [minimized, setMinimized] = useState(false);
  const openGuide = SERIES_GUIDES.find((guide) => guide.id === openId) ?? null;

  function restore() {
    setMinimized(false);
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  }

  useParkedTab(
    openGuide && minimized ? `guide:${openGuide.id}` : null,
    openGuide?.title ?? "",
    restore,
    () => {
      setOpenId(null);
      setMinimized(false);
    },
  );

  return (
    <section ref={sectionRef} className="mt-8 rounded-[22px] bg-white p-4 shadow-[0_8px_30px_rgba(10,10,10,0.06)]">
      <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1c1c1c]/40 uppercase">Guides</p>
      <h2 className="mt-1 text-[1.15rem] font-semibold tracking-[-0.04em]">Read them in this order.</h2>
      <ul className="mt-4 flex gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SERIES_GUIDES.map((guide) => {
          const open = guide.id === openId;
          return (
            <li key={guide.id} className="min-w-[7.25rem] flex-1">
              <button
                type="button"
                aria-expanded={open && !minimized}
                onClick={() => {
                  if (open && minimized) {
                    restore();
                    return;
                  }
                  setMinimized(false);
                  setOpenId(open ? null : guide.id);
                }}
                className={`flex h-[5.25rem] w-full flex-col items-start justify-between rounded-[16px] px-3 py-2.5 text-left ${open ? "bg-[#1c1c1c] text-white" : "bg-[#f5f5f5] text-[#1c1c1c]"}`}
              >
                <GuideIcon id={guide.id} />
                <span className="text-[13px] leading-tight font-semibold tracking-[-0.03em]">{guide.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {openGuide && !minimized ? (
        <article className="mt-3 max-h-[32rem] overflow-y-auto overscroll-contain rounded-[16px] bg-[#f5f5f5] px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="sticky top-0 z-10 -mx-1 flex justify-end bg-[#f5f5f5] pb-1">
            <button
              type="button"
              aria-label="Minimise"
              onClick={() => setMinimized(true)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#1c1c1c]/55 hover:bg-black/5"
            >
              <MinimiseIcon />
            </button>
          </div>
          {openGuide.blocks.map((block, blockIndex) => (
            <Block key={`${openGuide.id}-${blockIndex}`} block={block} />
          ))}
        </article>
      ) : null}
    </section>
  );
}
