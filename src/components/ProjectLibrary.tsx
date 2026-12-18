"use client";

import { useEffect, useState } from "react";
import { ProjectFolder } from "@/components/ProjectFolder";
import { newProjectSlug, readLibrary, writeLibrary, type LibraryFolder } from "@/lib/project-library";

export function ProjectLibrary({ defaults }: { defaults: LibraryFolder[] }) {
  const [folders, setFolders] = useState<LibraryFolder[]>(defaults);

  useEffect(() => {
    const saved = readLibrary();
    if (saved) setFolders(saved);
  }, []);

  function update(next: LibraryFolder[]) {
    setFolders(next);
    writeLibrary(next);
  }

  function patchFolder(id: string, patch: (folder: LibraryFolder) => LibraryFolder) {
    update(folders.map((folder) => (folder.id === id ? patch(folder) : folder)));
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => update([...folders, { id: crypto.randomUUID(), name: "New folder", projects: [] }])}
          className="rounded-full bg-[#1c1c1c] px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-[#1c1c1c]/80"
        >
          + New folder
        </button>
      </div>
      {folders.map((folder) => (
        <ProjectFolder
          key={folder.id}
          title={folder.name}
          projects={folder.projects}
          onRename={(name) => patchFolder(folder.id, (current) => ({ ...current, name }))}
          onDelete={() => update(folders.filter((entry) => entry.id !== folder.id))}
          onAddProject={(name) =>
            patchFolder(folder.id, (current) => ({
              ...current,
              projects: [...current.projects, { slug: newProjectSlug(), name, excerpt: "", image: "", alt: "" }],
            }))
          }
          onDeleteProject={(slug) =>
            patchFolder(folder.id, (current) => ({
              ...current,
              projects: current.projects.filter((project) => project.slug !== slug),
            }))
          }
        />
      ))}
      {folders.length === 0 ? (
        <p className="py-10 text-center text-[13px] font-medium text-[#1c1c1c]/40">No folders yet.</p>
      ) : null}
    </div>
  );
}
