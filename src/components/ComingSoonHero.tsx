"use client";

import { motion } from "framer-motion";
import { NoiseOverlay, PlusIcon, ReadabilityGradient } from "@/components/Hero";
import { SpaceBackground } from "@/components/SpaceBackground";

const ease = [0.25, 0.1, 0.25, 1] as const;

type ComingSoonHeroProps = {
  title: string;
  kicker?: string;
};

export function ComingSoonHero({ title, kicker }: ComingSoonHeroProps) {
  return (
    <section className="bg-white">
      <div className="h-[calc(100dvh-61px-1.75rem)] px-1 sm:h-[calc(100vh-61px)]">
        <div className="h-full pb-1">
          <div className="relative h-full overflow-hidden rounded-[25px] bg-[#0a0a0a]">
            <div className="absolute inset-0 overflow-hidden bg-black">
              <SpaceBackground />
              <NoiseOverlay />
              <ReadabilityGradient />
            </div>

            <div className="relative z-10 flex h-full flex-col justify-between px-5 py-6 sm:px-6 sm:py-10 md:px-9 md:py-14 lg:py-[72px]">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease }}
              >
                <h1 className="m-0 text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.88] font-semibold tracking-[-0.06em] text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                  {title}
                </h1>
                {kicker ? (
                  <p className="mt-3 pl-0.5 text-[clamp(1.35rem,2.8vw,2.2rem)] font-medium tracking-[-0.04em] text-white/75">
                    {kicker}
                  </p>
                ) : null}
              </motion.div>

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

              <motion.p
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35, ease }}
                className="text-[clamp(1.75rem,3.8vw,3.15rem)] leading-[1.12] font-semibold tracking-[-0.04em] text-white"
              >
                Coming soon
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
