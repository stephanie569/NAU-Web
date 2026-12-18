"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MoodboardBoard } from "@/components/MoodboardBoard";
import type { MoodboardProject } from "@/lib/moodboard-projects";
import { findLibraryProject } from "@/lib/project-library";

/** Opens a project that was created in the browser and only exists in local storage. */
export function CustomProjectBoard({ slug }: { slug: string }) {
  const [project, setProject] = useState<MoodboardProject | null | undefined>(undefined);

  useEffect(() => {
    const found = findLibraryProject(slug);
    setProject(found ? { slug, name: found.name, cardTitle: found.name, excerpt: found.excerpt } : null);
  }, [slug]);

  if (project === undefined) return null;
  if (!project) {
    return (
      <section className="flex min-h-svh flex-col items-center justify-center gap-3 bg-[#f5f5f5] text-[#1c1c1c]">
        <p className="text-[15px] font-semibold">This project was deleted or lives in another browser.</p>
        <Link href="/product/clients" className="rounded-full bg-[#1c1c1c] px-4 py-2 text-[13px] font-semibold text-white">
          Back to projects
        </Link>
      </section>
    );
  }
  return <MoodboardBoard project={project} />;
}
