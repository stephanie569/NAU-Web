import type { BlogPost } from "@/lib/blog-types";

const post: BlogPost = {
  slug: "how-much-does-ugc-video-cost",
  title: "How much does a UGC video cost?",
  excerpt:
    "Per-video quotes look cheap until you add rights, samples and the brief. Here's how to read the real price.",
  date: "November 22, 2026",
  category: "Content",
  image: "/images/blog/blog-81-ugc-video-cost.png",
  metaDescription:
    "How much does a UGC video cost? Per-video vs package pricing, freelancers vs agencies, what's included or excluded, and real series economics.",
  relatedSlugs: [
    "how-much-does-ugc-video-series-cost",
    "what-affects-ugc-video-series-price",
    "are-usage-rights-included-in-ugc-pricing",
    "do-i-need-to-send-free-products-to-ugc-creators",
  ],
  content: [
    {
      type: "p",
      text: "How much a UGC video costs depends on whether you buy one clip or a planned series, who makes it, and what sits outside the headline fee. Freelancers usually price per video, with strategy, revisions and usage rights as add-ons. Agencies and studios more often sell packages. For a concrete series reference, nau's Full cycle · UGC is €1,000 excl. VAT for research, a 60-day plan and 10 videos in 4–6 weeks.",
    },
    {
      type: "p",
      text: "Three quotes are rarely comparable until you line up brief ownership, rights, revisions and samples. A cheap clip with no brief is not the same product as a strategy-led piece.",
    },
    {
      type: "h2",
      text: "Is per-video pricing cheaper than a package?",
    },
    {
      type: "p",
      text: "Per-video looks cheaper on a spreadsheet. Packages often win on total cost once you add briefing time, rights and the fact that one-offs rarely teach you which angle converts. See [UGC series cost](/essays/how-much-does-ugc-video-series-cost) and [what affects series price](/essays/what-affects-ugc-video-series-price).",
    },
    {
      type: "h2",
      text: "How do freelancers and agencies price UGC differently?",
    },
    {
      type: "table",
      headers: ["", "Freelance creator", "Agency / platform", "Strategy-led studio"],
      rows: [
        [
          "Pricing shape",
          "Per video + add-ons",
          "Package or retainer",
          "Project with strategy included",
        ],
        [
          "Brief ownership",
          "You write it (or pay extra)",
          "Light brief or script support",
          "Research and positioning included",
        ],
        [
          "Usage rights",
          "Usually extra",
          "Sometimes bundled, often limited",
          "Organic included; paid separate",
        ],
        [
          "Your management time",
          "High",
          "Medium",
          "Lower once strategy is agreed",
        ],
      ],
    },
    {
      type: "h2",
      text: "What is usually included — and excluded?",
    },
    {
      type: "p",
      text: "Often included: filming, a basic edit, maybe captions. Often excluded or ambiguous: strategy, paid-ad rights, whitelisting, product samples/shipping, extra revision rounds and reshoots. Clarify [usage rights](/essays/are-usage-rights-included-in-ugc-pricing) and [samples](/essays/do-i-need-to-send-free-products-to-ugc-creators) in writing.",
    },
    {
      type: "h2",
      text: "When is a single UGC video worth buying?",
    },
    {
      type: "p",
      text: "When your message is already clear and you need one specific asset (a demo, a testimonial cut). If you still need to learn which angle works, buy a short series instead. Explore [services](/#services) if you want the full cycle.",
    },
    {
      type: "cta",
      lead: "Want ten UGC videos built on research and a 60-day plan, or a clear read on whether a single-video quote is enough? Book a free discovery call.",
      button: "Book a free discovery call",
      href: "/contact",
    },
  ],
};

export default post;
