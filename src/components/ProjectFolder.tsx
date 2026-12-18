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
  onRename: (name: string) => void;
  onDelete: () => void;
  onAddProject: (name: string) => void;
  onDeleteProject: (slug: string) => void;
};

const PREVIEW_COUNT = 3;

export function ProjectFolder({
  title,
  projects,
  defaultOpen = false,
  onRename,
  onDelete,
  onAddProject,
  onDeleteProject,
}: ProjectFolderProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [adding, setAdding] = useState(false);
  const [draftName, setDraftName] = useState("");
  const panelId = useId();
  const previewProjects = projects.slice(0, PREVIEW_COUNT);
  const extraProjects = projects.slice(PREVIEW_COUNT);
  const shown = open ? projects : previewProjects;

  function createProject() {
    const name = draftName.trim();
    if (name) onAddProject(name);
    setDraftName("");
    setAdding(false);
  }

  return (
    <div className="relative w-full">
      <div className="absolute top-0 left-3 z-10 flex h-7 items-center gap-1 rounded-t-[10px] border border-b-0 border-white/45 bg-white/25 pr-1.5 pl-3 backdrop-blur-md">
        <input
          value={title}
          onChange={(event) => onRename(event.target.value)}
          aria-label="Folder name"
          size={Math.max(4, title.length)}
          className="bg-transparent text-[12px] font-semibold tracking-[-0.02em] text-[#1c1c1c]/80 outline-none focus:text-[#1c1c1c]"
        />
        <button
          type="button"
          onClick={() => {
            const note = projects.length ? ` and its ${projects.length} project${projects.length === 1 ? "" : "s"}` : "";
            if (window.confirm(`Delete the ${title || "untitled"} folder${note}?`)) onDelete();
          }}
          aria-label={`Delete the ${title} folder`}
          className="flex h-5 w-5 items-center justify-center rounded-full text-[13px] leading-none text-[#1c1c1c]/35 hover:bg-white/60 hover:text-[#1c1c1c]"
        >
          ×
        </button>
      </div>

      <div className="mt-6 flex items-stretch gap-2.5">
        <div
          id={panelId}
          className="relative min-w-0 flex-1 overflow-hidden rounded-[18px] border border-white/50 bg-white/20 shadow-[0_10px_40px_rgba(10,10,10,0.06)] backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => {
              setOpen(true);
              setAdding(true);
            }}
            className="absolute top-3 right-4 z-10 rounded-full bg-[#1c1c1c] px-3 py-1 text-[12px] font-semibold text-white hover:bg-[#1c1c1c]/80"
          >
            + New project
          </button>
          <div
            className={`grid gap-3 px-5 pt-12 pb-5 sm:gap-4 sm:px-7 ${
              shown.length === 0 && !adding
                ? "min-h-[148px] place-items-center sm:min-h-[168px]"
                : open
                  ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
                  : "grid-cols-3 place-items-center"
            }`}
          >
            {shown.map((project) => (
              <div key={project.slug} className="group relative mx-auto w-full max-w-[140px]">
                <Link
                  href={`/product/project/${project.slug}`}
                  className="relative block w-full overflow-hidden rounded-[12px] border border-white/80 bg-white shadow-[0_8px_24px_rgba(10,10,10,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(10,10,10,0.12)]"
                >
                  <span className="relative block aspect-[4/5] bg-[#f7f7f7]">
                    {project.image ? (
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
                    ) : (
                      <span className="flex h-full items-center justify-center text-[34px] font-semibold tracking-[-0.05em] text-[#1c1c1c]/20">
                        {project.name.slice(0, 1).toUpperCase()}
                      </span>
                    )}
                  </span>
                  <span className="block truncate px-2 py-1.5 text-center text-[11px] font-semibold tracking-[-0.02em] text-[#1c1c1c]/75">
                    {project.name}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Delete ${project.name}?`)) onDeleteProject(project.slug);
                  }}
                  aria-label={`Delete ${project.name}`}
                  className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[13px] leading-none text-[#1c1c1c]/60 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 hover:text-[#1c1c1c] focus-visible:opacity-100"
                >
                  ×
                </button>
              </div>
            ))}
            {adding ? (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  createProject();
                }}
                className="mx-auto flex aspect-[4/5] w-full max-w-[140px] flex-col justify-center gap-2 rounded-[12px] border border-white/80 bg-white p-2.5 shadow-[0_8px_24px_rgba(10,10,10,0.08)]"
              >
                <input
                  autoFocus
                  value={draftName}
                  onChange={(event) => setDraftName(event.target.value)}
                  onBlur={createProject}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      createProject();
                    }
                    if (event.key === "Escape") {
                      setDraftName("");
                      setAdding(false);
                    }
                  }}
                  placeholder="Project name"
                  className="w-full rounded-[8px] bg-[#f5f5f5] px-2 py-1.5 text-[12px] font-semibold outline-none"
                />
                <span className="text-center text-[10px] font-medium text-[#1c1c1c]/40">Enter to create</span>
              </form>
            ) : null}
            {projects.length === 0 && !adding ? (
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
