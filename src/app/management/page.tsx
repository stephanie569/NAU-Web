import type { Metadata } from "next";
import { ComingSoonHero } from "@/components/ComingSoonHero";

export const metadata: Metadata = {
  title: "Management – nau studio",
  description:
    "Ongoing management for your campaign series — publishing, iteration, and the system that keeps the work working after delivery.",
  openGraph: {
    title: "Management – nau studio",
    description:
      "Ongoing management for your campaign series — publishing, iteration, and the system that keeps the work working after delivery.",
    type: "website",
  },
  alternates: {
    canonical: "/management",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function ManagementPage() {
  return (
    <ComingSoonHero title="Management." kicker="After the series goes live" />
  );
}
