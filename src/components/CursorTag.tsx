"use client";

import { useEffect, useRef, useState } from "react";

export const CURSOR_TAG_CAUGHT_EVENT = "nau:cursor-caught";

type CursorTagProps = {
  label?: string;
  caughtLabel?: string;
};

const CAUGHT_MS = 2800;

export function CursorTag({
  label = "You",
  caughtLabel = "Ha, ha, I got you!",
}: CursorTagProps) {
  const tagRef = useRef<HTMLDivElement>(null);
  const [caught, setCaught] = useState(false);
  const [inside, setInside] = useState(false);

  useEffect(() => {
    let timer = 0;
    const onCaught = () => {
      setCaught(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setCaught(false), CAUGHT_MS);
    };
    window.addEventListener(CURSOR_TAG_CAUGHT_EVENT, onCaught);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CURSOR_TAG_CAUGHT_EVENT, onCaught);
    };
  }, []);

  useEffect(() => {
    const tag = tagRef.current;
    const host = tag?.parentElement;
    if (!tag || !host) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    let visible = false;

    const render = () => {
      const ease = reduced ? 1 : 0.22;
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      tag.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1) {
        raf = window.requestAnimationFrame(render);
      } else {
        raf = 0;
      }
    };

    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetX = event.clientX - rect.left + 18;
      targetY = event.clientY - rect.top + 22;
      if (!visible) {
        x = targetX;
        y = targetY;
        visible = true;
        setInside(true);
      }
      if (!raf) raf = window.requestAnimationFrame(render);
    };

    const onLeave = () => {
      visible = false;
      setInside(false);
    };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      window.cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={tagRef}
      aria-hidden
      className={`pointer-events-none absolute top-0 left-0 z-20 rounded-[9px] bg-white px-2.5 py-1 text-[14px] font-medium tracking-[-0.02em] whitespace-nowrap text-[#0a0a0a] shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-opacity duration-200 ${
        caught && inside ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="font-semibold">{label}</span>
      <span className="text-[#0a0a0a]/55"> — </span>
      {caughtLabel}
    </div>
  );
}
