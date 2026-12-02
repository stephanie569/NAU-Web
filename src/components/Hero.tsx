"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useSpring } from "framer-motion";
import { NauButton } from "@/components/NauButton";
import { NauLogoMark } from "@/components/NauLogoMark";
import { CURSOR_TAG_CAUGHT_EVENT, CursorTag } from "@/components/CursorTag";
import { SpaceBackground } from "@/components/SpaceBackground";

export function PlusIcon() {
  return (
    <span className="relative block h-3 w-3" aria-hidden>
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-white/70" />
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-white/70" />
    </span>
  );
}

export function NoiseOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[1] opacity-[0.08] mix-blend-soft-light"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }}
    />
  );
}

export function ReadabilityGradient() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[2]"
      style={{
        background: `
          linear-gradient(
            115deg,
            rgba(0, 0, 0, 0.28) 0%,
            rgba(0, 0, 0, 0.05) 50%,
            rgba(0, 0, 0, 0.18) 100%
          ),
          linear-gradient(
            to top,
            rgba(0, 0, 0, 0.4) 0%,
            rgba(0, 0, 0, 0) 40%
          )
        `,
      }}
    />
  );
}

function HeroProfileCard() {
  return (
    <div className="flex max-w-[440px] rounded-[22px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
      <div className="relative w-[148px] shrink-0 self-stretch overflow-hidden rounded-l-[22px] sm:w-[168px]">
        <Image
          src="/images/stefani-dimitrova-portrait.jpg"
          alt="Stefani Dimitrova"
          fill
          className="object-cover object-[center_28%]"
          sizes="168px"
          priority
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-4 px-5 py-5 sm:px-7 sm:py-7">
        <div>
          <p className="text-[14px] font-medium tracking-[-0.04em] text-[#0a0a0a]/55">
            Founder at nau studio
          </p>
          <p className="mt-1.5 text-[21px] leading-tight font-semibold tracking-[-0.04em] text-[#0a0a0a] sm:text-[22px]">
            Stefani Dimitrova
          </p>
        </div>
        <NauButton href="/contact">Work with me</NauButton>
      </div>
    </div>
  );
}

const DODGE_MS = 2000;
const DODGE_RANGE = 140;
const DODGE_MAX = 90;
const DODGE_EDGE = 12;

function DodgingProfileCard() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 260, damping: 22 });
  const y = useSpring(0, { stiffness: 260, damping: 22 });

  useEffect(() => {
    const card = ref.current;
    const host = card?.closest<HTMLElement>("[data-hero-card]");
    if (!card || !host) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let chasedMs = 0;
    let lastNearAt = 0;
    let done = false;

    const onMove = (event: PointerEvent) => {
      if (done) return;
      const ox = x.get();
      const oy = y.get();
      const r = card.getBoundingClientRect();
      const left = r.left - ox;
      const top = r.top - oy;
      const right = left + r.width;
      const bottom = top + r.height;

      const nearestX = Math.max(left, Math.min(event.clientX, right));
      const nearestY = Math.max(top, Math.min(event.clientY, bottom));
      const gap = Math.hypot(event.clientX - nearestX, event.clientY - nearestY);

      const now = performance.now();
      if (gap > DODGE_RANGE) {
        lastNearAt = 0;
        x.set(0);
        y.set(0);
        return;
      }

      if (lastNearAt) chasedMs += Math.min(now - lastNearAt, 120);
      lastNearAt = now;
      if (chasedMs > DODGE_MS) {
        done = true;
        x.set(0);
        y.set(0);
        window.dispatchEvent(new Event(CURSOR_TAG_CAUGHT_EVENT));
        return;
      }

      const cx = left + r.width / 2;
      const cy = top + r.height / 2;
      const dx = cx - event.clientX;
      const dy = cy - event.clientY;
      const len = Math.hypot(dx, dy) || 1;
      const push = DODGE_MAX * (1 - gap / DODGE_RANGE);

      const h = host.getBoundingClientRect();
      const nx = Math.max(h.left + DODGE_EDGE - left, Math.min(h.right - DODGE_EDGE - right, (dx / len) * push));
      const ny = Math.max(h.top + DODGE_EDGE - top, Math.min(h.bottom - DODGE_EDGE - bottom, (dy / len) * push));
      x.set(nx);
      y.set(ny);
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <motion.div ref={ref} style={{ x, y }}>
      <HeroProfileCard />
    </motion.div>
  );
}

export function HeroCard() {
  return (
    <div className="h-full pb-1">
      <div data-hero-card className="relative h-full overflow-hidden rounded-[25px] bg-[#0a0a0a]">
        <div className="absolute inset-0 overflow-hidden bg-black">
          <SpaceBackground />
          <NoiseOverlay />
          <ReadabilityGradient />
        </div>
        <CursorTag />

        <div className="relative z-10 flex h-full flex-col justify-between px-5 py-6 sm:px-6 sm:py-10 md:px-9 md:py-14 lg:py-[72px]">
          {/* Top: brand */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h1 className="m-0 leading-none">
              <span className="sr-only">nau studio</span>
              <NauLogoMark className="text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]" />
            </h1>
            <p className="mt-3 pl-0.5 text-[clamp(1.55rem,3.1vw,2.4rem)] font-medium tracking-[-0.04em] text-white/75">
              Studio
            </p>
          </motion.div>

          {/* Middle: plus marks */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden w-full items-center justify-between px-2 md:flex lg:px-10"
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <PlusIcon key={i} />
            ))}
          </motion.div>

          {/* Bottom: tagline + profile card */}
          <div className="grid grid-cols-1 items-end gap-5 sm:gap-8 lg:grid-cols-[1fr_auto] lg:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.35,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="max-w-md lg:max-w-xl"
            >
              <p className="text-[clamp(1.75rem,3.8vw,3.15rem)] leading-[1.12] font-semibold tracking-[-0.04em] text-white">
                Making good products
                <br />
                hard to{"\u00A0"}ignore
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.55,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="justify-self-start lg:justify-self-end"
            >
              <DodgingProfileCard />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="bg-white">
      <div className="h-[calc(100dvh-61px-1.75rem)] px-1 sm:h-[calc(100vh-61px)]">
        <HeroCard />
      </div>
    </section>
  );
}
