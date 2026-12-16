"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type ParkedTab = {
  id: string;
  title: string;
  onRestore: () => void;
  onClose: () => void;
};

let parked: ParkedTab[] = [];
const listeners = new Set<(tabs: ParkedTab[]) => void>();

function publish() {
  const next = parked.map((tab) => ({ ...tab }));
  listeners.forEach((listener) => listener(next));
}

export function useParkedTab(
  id: string | null,
  title: string,
  onRestore: () => void,
  onClose: () => void,
) {
  const restoreRef = useRef(onRestore);
  const closeRef = useRef(onClose);
  restoreRef.current = onRestore;
  closeRef.current = onClose;

  useEffect(() => {
    if (!id) return;
    const tab: ParkedTab = {
      id,
      title,
      onRestore: () => restoreRef.current(),
      onClose: () => closeRef.current(),
    };
    parked = [...parked.filter((entry) => entry.id !== id), tab];
    publish();
    return () => {
      parked = parked.filter((entry) => entry.id !== id);
      publish();
    };
  }, [id, title]);
}

export function ParkedTabs() {
  const [tabs, setTabs] = useState<ParkedTab[]>([]);

  useEffect(() => {
    listeners.add(setTabs);
    setTabs(parked.map((tab) => ({ ...tab })));
    return () => {
      listeners.delete(setTabs);
    };
  }, []);

  if (!tabs.length || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed right-4 bottom-4 z-[70] flex max-w-[min(20rem,calc(100vw-2rem))] flex-col items-end gap-2">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className="flex max-w-full items-center rounded-full bg-white py-1 pr-1 pl-1 shadow-[0_10px_30px_rgba(10,10,10,0.18)]"
        >
          <button
            type="button"
            onClick={tab.onRestore}
            className="min-w-0 truncate px-3 py-1.5 text-left text-[13px] font-semibold tracking-[-0.03em] text-[#1c1c1c]"
          >
            {tab.title}
          </button>
          <button
            type="button"
            aria-label={`Close ${tab.title}`}
            onClick={tab.onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[16px] leading-none text-[#1c1c1c]/50 hover:bg-[#f5f5f5]"
          >
            ×
          </button>
        </div>
      ))}
    </div>,
    document.body,
  );
}

export function MinimiseIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
      <path d="M3.5 8.5h9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
