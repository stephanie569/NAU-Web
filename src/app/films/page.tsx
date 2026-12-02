import type { Metadata } from "next";
import { ComingSoonHero } from "@/components/ComingSoonHero";

export const metadata: Metadata = {
  title: "Films – nau studio",
  description:
    "Documentary vlogs by nau studio — longer stories for brands, places, and people that need more than a campaign cut.",
  openGraph: {
    title: "Films – nau studio",
    description:
      "Documentary vlogs by nau studio — longer stories for brands, places, and people that need more than a campaign cut.",
    type: "website",
  },
  alternates: {
    canonical: "/films",
  },
};

export default function FilmsPage() {
  return (
    <ComingSoonHero title="Films." kicker="Documentary vlogs" />
  );
}
