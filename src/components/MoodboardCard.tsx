import Image from "next/image";
import Link from "next/link";

function Dots() {
  return (
    <div className="flex items-center gap-1.5 px-1">
      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
    </div>
  );
}

type MoodboardCardProps = {
  href: string;
  name: string;
  kicker: string;
  image: string;
  alt: string;
  bar: string;
  meta: string;
  excerpt: string;
  action?: string;
  compact?: boolean;
};

export function MoodboardCard({
  href,
  name,
  kicker,
  image,
  alt,
  bar,
  meta,
  excerpt,
  action = "Open board",
  compact = false,
}: MoodboardCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_8px_30px_rgba(10,10,10,0.06)]">
        <div className="flex items-center justify-between px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="flex min-w-0 items-baseline gap-1">
            <span className="truncate text-[14px] font-medium tracking-[-0.04em] text-[#0a0a0a] sm:text-[15px]">
              {name}
            </span>
            <span className="hidden shrink-0 text-[11px] font-medium text-[#090909]/60 sm:inline sm:text-xs">
              {kicker}
            </span>
          </div>
          <Dots />
        </div>

        <div className="relative mx-1 aspect-square overflow-hidden rounded-[12px] bg-white">
          <div className="absolute inset-x-3 top-11 bottom-3">
            <Image
              src={image}
              alt={alt}
              fill
              className="object-contain object-center"
              sizes={compact ? "(max-width: 640px) 100vw, 30vw" : "(max-width: 640px) 100vw, 50vw"}
            />
          </div>
          <div className="absolute inset-x-0 top-0 z-[1] flex items-center justify-center bg-[#0a0a0a] px-3 py-2">
            <span className="text-[10px] font-semibold tracking-[0.2em] text-white uppercase">{bar}</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 px-4 py-4 sm:px-5 sm:py-5">
          <p className="text-[12px] font-medium tracking-[0.12em] text-[#0a0a0a]/40 uppercase">{meta}</p>
          <p className="line-clamp-3 text-[14px] leading-relaxed font-medium tracking-[-0.03em] text-[#0a0a0a]/60">
            {excerpt}
          </p>
          <span className="mt-auto inline-flex w-full items-center justify-center rounded-full bg-[#0a0a0a] px-4 py-2.5 text-[13px] font-semibold tracking-[-0.03em] text-white transition-opacity group-hover:opacity-90">
            {action}
          </span>
        </div>
      </article>
    </Link>
  );
}
