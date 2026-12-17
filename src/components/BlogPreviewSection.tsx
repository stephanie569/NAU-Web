import Image from "next/image";
import Link from "next/link";
import { NauButton } from "@/components/NauButton";
import { NauLogoMark } from "@/components/NauLogoMark";
import {
  blogFeaturedPost,
  blogPreviewPosts,
  blogSectionCopy,
} from "@/lib/sections";

function CardPlusIcon() {
  return (
    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
      <span className="absolute h-px w-3 bg-[#0a0a0a]" />
      <span className="absolute h-3 w-px bg-[#0a0a0a]" />
    </span>
  );
}

function BlogCard({
  post,
}: {
  post: (typeof blogPreviewPosts)[number];
}) {
  return (
    <Link
      href={`/essays/${post.slug}`}
      className="group flex min-h-[340px] flex-col justify-between rounded-[14px] border border-white/10 bg-white/[0.05] p-5 md:min-h-[360px] md:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px]">
          <Image
            src={post.authorImage}
            alt=""
            fill
            className="object-cover grayscale"
            sizes="56px"
          />
        </div>
        <CardPlusIcon />
      </div>

      <div>
        <p className="text-[13px] font-medium tracking-[-0.04em] text-white/50">
          {post.date}
        </p>
        <h3 className="mt-3 text-[18px] leading-snug font-semibold tracking-[-0.04em] text-white transition-opacity group-hover:opacity-70">
          {post.title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed font-medium tracking-[-0.04em] text-white/55">
          {post.excerpt}
        </p>
      </div>
    </Link>
  );
}

function FeaturedBlogCard() {
  const { featuredTitle } = blogSectionCopy;

  return (
    <Link
      href={`/essays/${blogFeaturedPost.slug}`}
      className="group flex min-h-[340px] flex-col overflow-hidden rounded-[14px] border border-white/10 bg-[#f5f5f5] md:col-span-2 md:min-h-[360px] lg:col-span-2"
    >
      <div className="relative min-h-[220px] flex-1">
        <Image
          src={blogFeaturedPost.image}
          alt={featuredTitle}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="flex items-end justify-between gap-4 bg-[#0a0a0a] p-6 md:p-7">
        <NauLogoMark size="xs" className="text-white" />
        <p className="text-right text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.05] font-semibold tracking-[-0.06em] text-white">
          {featuredTitle}
        </p>
      </div>
    </Link>
  );
}

export function BlogPreviewSection() {
  const { title, titleMuted, cta, ctaHref } = blogSectionCopy;

  return (
    <section
      id="essays"
      data-header-theme="dark"
      className="scroll-mt-[61px] bg-[#0a0a0a] px-6 py-14 md:px-9 md:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1520px]">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-10 lg:mb-12">
          <div className="sm:order-1 sm:pb-1">
            <NauButton href={ctaHref} variant="light" electric={false}>
              {cta}
            </NauButton>
          </div>
          <h2 className="text-left text-[clamp(2.25rem,5.5vw,4rem)] leading-[0.95] font-semibold tracking-[-0.06em] text-white sm:order-2 sm:text-right">
            <span className="block">{title}</span>
            <span className="block text-white/55">{titleMuted}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-1 md:grid-cols-2 lg:grid-cols-4">
          {blogPreviewPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
          <FeaturedBlogCard />
        </div>
      </div>
    </section>
  );
}
