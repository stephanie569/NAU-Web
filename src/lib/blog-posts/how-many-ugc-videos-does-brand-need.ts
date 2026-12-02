import type { BlogPost } from "@/lib/blog-types";

const post: BlogPost = {
  slug: "how-many-ugc-videos-does-brand-need",
  title: "How many UGC videos does a brand need?",
  excerpt:
    "Most brands don't need a library. They need enough angles to learn something in 60 days.",
  date: "November 18, 2026",
  category: "Content",
  image: "/images/blog/blog-85-how-many-ugc.png",
  metaDescription:
    "How many UGC videos does a brand need? Why about 10 is a practical start for most product brands, how 3 vs 5 vs 10 vs 20 compare, and when to film more.",
  relatedSlugs: [
    "how-many-videos-does-product-launch-need",
    "how-much-does-ugc-video-series-cost",
    "how-long-does-ugc-video-series-take-to-produce",
    "ugc-vs-brand-video-which-builds-trust",
  ],
  content: [
    {
      type: "p",
      text: "Most product brands need roughly 10 UGC videos as a practical starting point: enough to test several angles, publish consistently for about 60 days, and learn which messages land before you scale. A single one-off can create a spike; a short series builds recognition. That is the number I plan around at nau.",
    },
    {
      type: "p",
      text: "Ten is not sacred. It is a working compromise between coverage, repetition and the time a small team can protect. Three usually teaches you nothing. Twenty often collapses into thin scripts.",
    },
    {
      type: "h2",
      text: "How many UGC videos: 3 vs 5 vs 10 vs 20?",
    },
    {
      type: "table",
      headers: ["Volume", "What you learn", "Best for", "Main risk"],
      rows: [
        [
          "3",
          "Almost nothing about which angle wins",
          "Tight teaser or temporary stopgap",
          "Looks like a campaign; behaves like a one-off",
        ],
        [
          "5",
          "Early signals over 3–4 weeks",
          "Very small budgets that still want structure",
          "Not enough repetition for recognition",
        ],
        [
          "10",
          "Clear winners and losers by mid-series",
          "Most product brands starting a UGC system",
          "Only works if strategy comes first",
        ],
        [
          "20",
          "Lots of data if quality holds",
          "Teams with clear messaging and publish capacity",
          "Scripts get thin; publishing slips",
        ],
      ],
    },
    {
      type: "h2",
      text: "How is this different from a product launch series?",
    },
    {
      type: "p",
      text: "A launch series is time-boxed around go-live (problem → demo → proof → objection). Always-on UGC keeps testing angles after launch. The planning logic overlaps — see [how many videos a product launch needs](/essays/how-many-videos-does-product-launch-need) — but the calendar and success metrics differ.",
    },
    {
      type: "h2",
      text: "When does a brand need fewer or more than 10?",
    },
    {
      type: "p",
      text: "Fewer when budget is tight and the message is already clear — ship problem, demo, proof, objection, CTA. More when you have multiple products, markets or a proven always-on engine. Format choice: [UGC vs brand video](/essays/ugc-vs-brand-video-which-builds-trust).",
    },
    {
      type: "h2",
      text: "How should you decide your number?",
    },
    {
      type: "p",
      text: "Start from the learning goal and the publish cadence you can keep, not from a vanity library size. Full cycle · UGC at nau is €1,000 excl. VAT for research, a 60-day plan and 10 videos in 4–6 weeks — [pricing](/essays/how-much-does-ugc-video-series-cost), [timeline](/essays/how-long-does-ugc-video-series-take-to-produce) and [services](/#services).",
    },
    {
      type: "cta",
      lead: "Want a series of 10 UGC videos with research, positioning and a 60-day plan? Book a free discovery call and we'll see if it's the right fit.",
      button: "Book a free discovery call",
      href: "/contact",
    },
  ],
};

export default post;
