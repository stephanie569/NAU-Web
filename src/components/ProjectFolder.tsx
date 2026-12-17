"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

export type FolderProject = {
  slug: string;
  name: string;
  excerpt: string;
  image: string;
  alt: string;
  imageFit?: "contain" | "cover";
};

type ProjectFolderProps = {
  title: string;
  projects: FolderProject[];
  defaultOpen?: boolean;
};

const PREVIEW_COUNT = 3;

export function ProjectFolder({ title, projects, defaultOpen = false }: ProjectFolderProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const previewProjects = projects.slice(0, PREVIEW_COUNT);
  const extraProjects = projects.slice(PREVIEW_COUNT);
  const shown = open ? projects : previewProjects;

  return (
    <div className="relative w-full">
      <span className="absolute top-0 left-3 z-10 inline-flex h-7 items-center rounded-t-[10px] border border-b-0 border-white/45 bg-white/25 px-3 text-[12px] font-semibold tracking-[-0.02em] text-[#1c1c1c]/80 backdrop-blur-md">
        {title}
      </span>

      <div className="mt-6 flex items-stretch gap-2.5">
        <div
          id={panelId}
          className="relative min-w-0 flex-1 overflow-hidden rounded-[18px] border border-white/50 bg-white/20 shadow-[0_10px_40px_rgba(10,10,10,0.06)] backdrop-blur-md"
        >
          <div
            className={`grid gap-3 px-5 pt-9 pb-5 sm:gap-4 sm:px-7 ${
              shown.length === 0
                ? "min-h-[148px] place-items-center sm:min-h-[168px]"
                : open
                  ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
                  : "grid-cols-3 place-items-center"
            }`}
          >
            {shown.map((project) => (
              <Link
                key={project.slug}
                href={`/product/project/${project.slug}`}
                className="relative mx-auto block w-full max-w-[140px] overflow-hidden rounded-[12px] border border-white/80 bg-white shadow-[0_8px_24px_rgba(10,10,10,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(10,10,10,0.12)]"
              >
                <span className="relative block aspect-[4/5] bg-[#f7f7f7]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    className={
                      project.imageFit === "cover"
                        ? "object-cover object-center"
                        : "object-contain object-center p-2"
                    }
                    sizes="140px"
                  />
                </span>
                <span className="block truncate px-2 py-1.5 text-center text-[11px] font-semibold tracking-[-0.02em] text-[#1c1c1c]/75">
                  {project.name}
                </span>
              </Link>
            ))}
            {projects.length === 0 ? (
              <span className="text-[13px] font-medium text-[#1c1c1c]/40">Empty folder</span>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
          className="flex w-12 shrink-0 flex-col items-center justify-center gap-2 self-stretch rounded-[18px] border border-white/50 bg-white/25 text-[#1c1c1c]/70 shadow-[0_10px_40px_rgba(10,10,10,0.06)] backdrop-blur-md transition hover:bg-white/40 hover:text-[#1c1c1c] sm:w-14"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1c1c1c] text-white">
            <OpenIcon open={open} />
          </span>
          <span className="text-[10px] font-semibold tracking-[0.1em] uppercase [writing-mode:vertical-rl] rotate-180">
            {open ? "Close" : "Open"}
          </span>
          {!open && extraProjects.length > 0 ? (
            <span className="text-[10px] font-semibold text-[#1c1c1c]/40">+{extraProjects.length}</span>
          ) : null}
        </button>
      </div>
    </div>
  );
}

function OpenIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden fill="none">
      <path
        d={open ? "M3.2 8.2 7 4.4l3.8 3.8" : "M3.2 5.8 7 9.6l3.8-3.8"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
