import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomProjectBoard } from "@/components/CustomProjectBoard";
import { MoodboardBoard } from "@/components/MoodboardBoard";
import { isCustomSlug } from "@/lib/project-library";
import {
  getMoodboardProject,
  moodboardProjects,
} from "@/lib/moodboard-projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return moodboardProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getMoodboardProject(slug);
  if (!project) return {};

  const title = `Project ${project.name} – nau studio`;
  const description = `Product work for ${project.name}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/product/project/${project.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function MoodboardProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getMoodboardProject(slug);
  if (project) return <MoodboardBoard project={project} />;
  if (isCustomSlug(slug)) return <CustomProjectBoard slug={slug} />;
  notFound();
}
