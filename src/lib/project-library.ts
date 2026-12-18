import type { FolderProject } from "@/components/ProjectFolder";

export type LibraryFolder = {
  id: string;
  name: string;
  projects: FolderProject[];
};

const STORAGE_KEY = "nau-project-library-v1";

/** Projects made in the browser get this prefix, so the project page knows to look them up locally. */
export const CUSTOM_PREFIX = "p-";

export function isCustomSlug(slug: string) {
  return slug.startsWith(CUSTOM_PREFIX);
}

export function newProjectSlug() {
  return `${CUSTOM_PREFIX}${crypto.randomUUID().slice(0, 8)}`;
}

function isProject(value: unknown): value is FolderProject {
  const project = value as FolderProject;
  return Boolean(project) && typeof project.slug === "string" && typeof project.name === "string";
}

export function readLibrary(): LibraryFolder[] | null {
  if (typeof window === "undefined") return null;
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as unknown;
    if (!Array.isArray(parsed)) return null;
    return parsed.flatMap((folder) => {
      if (!folder || typeof folder.id !== "string" || typeof folder.name !== "string") return [];
      const projects = Array.isArray(folder.projects) ? folder.projects.filter(isProject) : [];
      return [{ id: folder.id, name: folder.name, projects }];
    });
  } catch {
    return null;
  }
}

export function writeLibrary(folders: LibraryFolder[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(folders));
  } catch {
    /* changes stay for this visit */
  }
}

export function findLibraryProject(slug: string) {
  for (const folder of readLibrary() ?? []) {
    const project = folder.projects.find((entry) => entry.slug === slug);
    if (project) return project;
  }
  return null;
}
