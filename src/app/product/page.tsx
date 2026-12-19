import type { Metadata } from "next";
import { DashboardWelcome, WeatherWidget } from "@/components/DashboardWelcome";
import { DropNews } from "@/components/DropNews";
import { MoodboardCard } from "@/components/MoodboardCard";
import { MoodboardBack } from "@/components/MoodboardBack";
import { MoodboardNav } from "@/components/MoodboardNav";
import { ProjectSlider } from "@/components/ProjectSlider";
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

export const revalidate = 86400;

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
            <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end">
              <div className="flex min-w-0 flex-1 items-end gap-2">
                <Diddi />
                <div className="min-w-0 flex-1 md:mr-[1.5cm]">
                  <p className="mb-1.5 ml-3 text-[11px] font-semibold tracking-[0.12em] text-[#1c1c1c]/40 uppercase">Diddi</p>
                  <div className="rounded-[22px] rounded-bl-[8px] bg-white px-4 py-3.5 shadow-[0_14px_36px_rgba(10,10,10,0.12)]">
                    <p className="text-[14.5px] leading-snug font-medium tracking-[-0.02em]">
                      Three series up next: Gonggar&rsquo;s shell for a wet commute and the crag, American Vintage&rsquo;s fleece under the coat, and Gregory&rsquo;s 22 litre bag for work.
                    </p>
                  </div>
                </div>
              </div>
              <div className="w-full shrink-0 md:w-[23rem]">
                <WeatherWidget />
              </div>
            </div>
          </header>

          <div className="px-5 pt-6 pb-24 md:px-7 md:pb-8">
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

function Diddi() {
  return <img src="/images/diddi.png" alt="Diddi" className="-mb-1 h-28 w-auto shrink-0 md:h-48" />;
}
