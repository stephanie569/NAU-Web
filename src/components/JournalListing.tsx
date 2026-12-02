"use client";

import { useMemo, useState } from "react";
import { EssayCard } from "@/components/EssayCard";
import type { BlogPostListing } from "@/lib/blog-types";

type SortOption = "newest" | "oldest" | "a-z";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "a-z", label: "A-Z" },
];

const TOPIC_FILTERS = [
  "Content",
  "Go-to-Market",
  "Research & Positioning",
  "All",
] as const;

function parsePostDate(date: string) {
  const parsed = Date.parse(date);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 text-[#0a0a0a]/35"
      aria-hidden
    >
      <circle
        cx="9"
        cy="9"
        r="5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M13.5 13.5L17 17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function JournalListing({ posts }: { posts: BlogPostListing[] }) {
  const categories = TOPIC_FILTERS;

  const [category, setCategory] = useState<string>("All");
  const [sort, setSort] = useState<SortOption>("newest");
  const [query, setQuery] = useState("");

  const latestSlugByCategory = useMemo(() => {
    const latest = new Map<string, BlogPostListing>();

    for (const post of posts) {
      const current = latest.get(post.category);
      if (!current || parsePostDate(post.date) > parsePostDate(current.date)) {
        latest.set(post.category, post);
      }
    }

    return new Map(
      [...latest.entries()].map(([categoryName, post]) => [
        categoryName,
        post.slug,
      ]),
    );
  }, [posts]);

  const banneredSlugs = useMemo(
    () => new Set(latestSlugByCategory.values()),
    [latestSlugByCategory],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const next = posts.filter((post) => {
      const matchesCategory =
        category === "All" ? true : post.category === category;
      const matchesQuery =
        q.length === 0 ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);

      return matchesCategory && matchesQuery;
    });

    next.sort((a, b) => {
      const aBannered = banneredSlugs.has(a.slug);
      const bBannered = banneredSlugs.has(b.slug);
      if (aBannered !== bBannered) return aBannered ? -1 : 1;

      if (sort === "a-z") return a.title.localeCompare(b.title);
      const diff = parsePostDate(a.date) - parsePostDate(b.date);
      return sort === "newest" ? -diff : diff;
    });

    return next;
  }, [posts, category, sort, query, banneredSlugs]);

  return (
    <div id="journal-listing">
      <div className="mb-8 flex flex-col gap-6 border-b border-[#0a0a0a]/08 pb-7 md:mb-10 md:gap-7 md:pb-9">
        <label className="relative block w-full max-w-2xl">
          <span className="sr-only">Search essays</span>
          <span className="pointer-events-none absolute top-1/2 left-4 z-[1] -translate-y-1/2 md:left-5">
            <SearchIcon />
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles and topics…"
            enterKeyHint="search"
            className="w-full appearance-none rounded-2xl border border-[#0a0a0a]/[0.08] bg-[#0a0a0a]/[0.04] py-3.5 pr-5 pl-12 text-[16px] font-medium tracking-[-0.04em] text-[#0a0a0a] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] outline-none transition-[border-color,background-color,box-shadow] placeholder:text-[#0a0a0a]/38 hover:border-[#0a0a0a]/14 hover:bg-[#0a0a0a]/[0.055] focus:border-[#0a0a0a]/22 focus:bg-white focus:shadow-[0_0_0_3px_rgba(10,10,10,0.06)] md:py-4 md:pl-12 md:text-[15px] [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none"
          />
        </label>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <p className="mb-2.5 text-xs uppercase tracking-widest text-[#0a0a0a]/45 md:mb-3">
              Filter by topic
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    className={`rounded-full border px-3 py-1.5 text-[13px] font-medium tracking-[-0.03em] transition-colors ${
                      active
                        ? "border-[#0a0a0a] bg-[#0a0a0a] text-white"
                        : "border-[#0a0a0a]/12 bg-white text-[#0a0a0a] hover:border-[#0a0a0a]/40"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:shrink-0">
            <p className="mb-2.5 text-xs uppercase tracking-widest text-[#0a0a0a]/45 md:mb-3">
              Sort
            </p>
            <div className="flex flex-wrap gap-2">
              {SORT_OPTIONS.map((option) => {
                const active = sort === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSort(option.value)}
                    className={`rounded-full border px-3 py-1.5 text-[13px] font-medium tracking-[-0.03em] transition-colors ${
                      active
                        ? "border-[#0a0a0a] bg-[#0a0a0a] text-white"
                        : "border-[#0a0a0a]/12 bg-white text-[#0a0a0a] hover:border-[#0a0a0a]/40"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-[13px] font-medium tracking-[-0.03em] text-[#0a0a0a]/45">
          Showing {filtered.length} of {posts.length}{" "}
          {filtered.length === 1 ? "essay" : "essays"}
          {category !== "All" ? ` in ${category}` : ""}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {filtered.map((post) => (
          <EssayCard
            key={post.slug}
            post={post}
            showLatest={banneredSlugs.has(post.slug)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-[15px] font-medium tracking-[-0.04em] text-[#0a0a0a]/60">
          No essays match that filter. Try another topic, or clear the search.
        </p>
      )}
    </div>
  );
}
