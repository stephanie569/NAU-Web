import type { Metadata } from "next";
import { MoodboardCard } from "@/components/MoodboardCard";
import { MoodboardBack } from "@/components/MoodboardBack";
import { MoodboardNav } from "@/components/MoodboardNav";
import { ProductLinkField } from "@/components/ProductLinkField";

export const metadata: Metadata = {
  title: "Project – nau studio",
  description: "Product projects from nau studio.",
  alternates: {
    canonical: "/product/clients",
  },
};

const clients = [
  {
    slug: "gonggar-sports",
    name: "Gonggar",
    excerpt: "If Gonggar Sports hired me",
    image: "/images/moodboard/projects/gonggar-jacket-cut.png",
    alt: "Gonggar Cougarcase hard-shell jacket, black with pale piping.",
  },
  {
    slug: "american-vintage",
    name: "American Vintage",
    excerpt: "Visual direction and references for American Vintage.",
    image: "/images/moodboard/projects/american-vintage-palmier.png",
    alt: "American Vintage Hoktown fleece jacket in palmier green.",
  },
  {
    slug: "gregory",
    name: "Gregory",
    excerpt: "Visual direction and references for Gregory.",
    image: "/images/moodboard/projects/gregory-cut.png",
    alt: "Gregory Aerolite 22L hiking backpack in black.",
  },
];

export default function MoodboardClientsPage() {
  return (
    <section className="flex min-h-svh bg-[#1c1c1c] text-[#1c1c1c]">
      <MoodboardNav />
      <div className="flex min-h-svh min-w-0 flex-1 flex-col bg-[#f5f5f5]">
        <header className="px-5 pt-5 md:px-7">
          <MoodboardBack fallback="/product" />
          <h1 className="mt-4 text-[1.7rem] leading-none font-semibold tracking-[-0.04em]">Project</h1>
        </header>
        <div className="px-5 pt-6 pb-8 md:px-7">
          <ProductLinkField />
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {clients.map((client) => (
            <MoodboardCard
              key={client.slug}
              href={`/product/project/${client.slug}`}
              name={client.name}
              kicker="/Project"
              image={client.image}
              alt={client.alt}
              bar="Project"
              meta="Product"
              excerpt={client.excerpt}
              compact
            />
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
