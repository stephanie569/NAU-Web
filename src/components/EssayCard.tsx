import Image from "next/image";
import Link from "next/link";
import type { BlogPostListing } from "@/lib/blog-types";

function DotsMenu() {
  return (
    <div className="flex items-center gap-1.5 px-1">
      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
    </div>
  );
}

type EssayCardProps = {
  post: BlogPostListing;
  showLatest?: boolean;
  className?: string;
  sizes?: string;
};

export function EssayCard({
  post,
  showLatest = false,
  className,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: EssayCardProps) {
  return (
    <Link
      href={`/essays/${post.slug}`}
      className={`group block h-full ${className ?? ""}`}
    >
      <article className="flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_8px_30px_rgba(10,10,10,0.06)]">
        <div className="flex items-center justify-between px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="flex min-w-0 items-baseline gap-1">
            <span className="truncate text-[14px] font-medium tracking-[-0.04em] text-[#0a0a0a] sm:text-[15px]">
              {post.title}
            </span>
            <span className="hidden shrink-0 text-[11px] font-medium tabular-nums text-[#090909]/60 sm:inline sm:text-xs">
              /{post.category.split(" ")[0]}
            </span>
          </div>
          <DotsMenu />
        </div>

        <div className="relative mx-1 aspect-[5/4] overflow-hidden rounded-[12px] sm:aspect-[4/3]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            sizes={sizes}
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/10" />
          {showLatest && (
            <div className="absolute inset-x-0 top-0 z-[1] flex items-center justify-center bg-[#0a0a0a] px-3 py-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                Latest
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 px-4 py-4 sm:px-5 sm:py-5">
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#0a0a0a]/40">
            {post.category} · {post.date}
          </p>
          <p className="line-clamp-3 text-[14px] leading-relaxed font-medium tracking-[-0.03em] text-[#0a0a0a]/60">
            {post.excerpt}
          </p>
          <span className="mt-auto inline-flex w-full items-center justify-center rounded-full bg-[#0a0a0a] px-4 py-2.5 text-[13px] font-semibold tracking-[-0.03em] text-white transition-opacity group-hover:opacity-90">
            Read essay
          </span>
        </div>
      </article>
    </Link>
  );
}
