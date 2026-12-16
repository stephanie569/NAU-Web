import type { Metadata } from "next";
import { DashboardWelcome } from "@/components/DashboardWelcome";
import { DropNews } from "@/components/DropNews";
import { MoodboardCard } from "@/components/MoodboardCard";
import { MoodboardBack } from "@/components/MoodboardBack";
import { MoodboardNav } from "@/components/MoodboardNav";
import { ProjectSlider } from "@/components/ProjectSlider";
import { ProductLinkField } from "@/components/ProductLinkField";
import { latestDropStories } from "@/lib/drop-news";

export const metadata: Metadata = {
  title: "Product – nau studio",
  description: "Product work from nau studio.",
  openGraph: {
    title: "Product – nau studio",
    description: "Product work from nau studio.",
    type: "website",
  },
  alternates: {
    canonical: "/product",
  },
};

const upcoming = [
  {
    slug: "gonggar-sports",
    name: "Gonggar",
    detail: "If Gonggar Sports hired me",
    status: "Up next",
    image: "/images/moodboard/projects/gonggar-jacket-cut.png",
    alt: "Gonggar Cougarcase hard-shell jacket, black with pale piping.",
  },
  {
    slug: "american-vintage",
    name: "American Vintage",
    detail: "Visual direction and references for American Vintage.",
    status: "Up next",
    image: "/images/moodboard/projects/american-vintage-palmier.png",
    alt: "American Vintage Hoktown fleece jacket in palmier green.",
  },
  {
    slug: "gregory",
    name: "Gregory",
    detail: "Visual direction and references for Gregory.",
    status: "Up next",
    image: "/images/moodboard/projects/gregory-cut.png",
    alt: "Gregory Aerolite 22L hiking backpack in black.",
  },
];

export const revalidate = 60 * 60 * 24;

export default async function MoodboardPage() {
  const stories = await latestDropStories();

  return (
    <section className="flex min-h-svh bg-[#1c1c1c] text-[#1c1c1c]">
      <div className="flex min-h-svh w-full">
        <MoodboardNav />
        <div className="flex min-w-0 flex-1 flex-col bg-[#f5f5f5]">
          <header className="px-5 pt-5 md:px-7">
            <MoodboardBack fallback="/" />
            <div className="mt-4">
              <DashboardWelcome />
            </div>
          </header>

          <div className="px-5 pt-6 pb-8 md:px-7">
            <ProductLinkField />
            <DropNews stories={stories} />
            <ProjectSlider>
              {upcoming.map((project) => (
                <MoodboardCard
                  key={project.slug}
                  href={`/product/project/${project.slug}`}
                  name={project.name}
                  kicker="/Projects"
                  image={project.image}
                  alt={project.alt}
                  bar={project.status}
                  meta="Product"
                  excerpt={project.detail}
                  compact
                />
              ))}
            </ProjectSlider>
          </div>
        </div>
      </div>
    </section>
  );
}
