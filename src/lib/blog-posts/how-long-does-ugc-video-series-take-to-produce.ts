import type { BlogPost } from "@/lib/blog-types";

const post: BlogPost = {
  slug: "how-long-does-ugc-video-series-take-to-produce",
  title: "How long does it take to produce a UGC video series?",
  excerpt:
    "A UGC series is not filmed in a weekend. The calendar is mostly research, samples and decisions — not camera time.",
  date: "November 17, 2026",
  category: "Content",
  image: "/images/blog/blog-86-ugc-timeline.png",
  metaDescription:
    "How long does a UGC video series take to produce? nau's full-cycle reference is 4–6 weeks for research plus 10 videos, with a phase timeline.",
  relatedSlugs: [
    "how-much-does-ugc-video-series-cost",
    "how-many-ugc-videos-does-brand-need",
    "how-many-videos-does-product-launch-need",
    "is-ugc-cheaper-than-traditional-video-production",
  ],
  content: [
    {
      type: "p",
      text: "Producing a UGC video series typically takes several weeks, not a few days, because research, briefing, samples, filming, editing and revisions all sit in the same calendar. As a concrete reference, nau's Full cycle · UGC package — research, positioning, a 60-day plan and 10 videos — is delivered in 4–6 weeks for €1,000 excl. VAT.",
    },
    {
      type: "p",
      text: "Filming day can be short. The thinking that makes the videos worth publishing is not. If you want a series that says the right thing consistently, the timeline has to make room for that work.",
    },
    {
      type: "h2",
      text: "What does a 4–6 week UGC timeline include?",
    },
    {
      type: "table",
      headers: ["Phase", "Rough timing", "What happens"],
      rows: [
        [
          "Discovery and brief",
          "Days 1–3",
          "Goals, channels, constraints, success definition",
        ],
        [
          "Research and positioning",
          "Days 3–10",
          "Category audit, competitor teardown, personas, messaging",
        ],
        [
          "60-day plan and scripts",
          "Days 8–14",
          "Angles mapped; hooks agreed before cameras roll",
        ],
        [
          "Samples and prep",
          "Parallel (critical path)",
          "Product arrives and is tested",
        ],
        [
          "Filming",
          "Typically 1–3 days once prep is ready",
          "UGC-style capture for the full series",
        ],
        [
          "Edit and first delivery",
          "About 1–2 weeks after filming",
          "Cuts, captions where agreed, review rounds",
        ],
      ],
    },
    {
      type: "h2",
      text: "Why can't a UGC series be done in a week?",
    },
    {
      type: "p",
      text: "Because samples, approvals and positioning debates eat the calendar — not because creators are slow with a phone. Late samples and committee feedback are the usual delays. Plan samples early: [free products for creators](/essays/do-i-need-to-send-free-products-to-ugc-creators).",
    },
    {
      type: "h2",
      text: "How should you plan backwards from a launch date?",
    },
    {
      type: "p",
      text: "Lock the publish window, then subtract 4–6 weeks for production and buffer for shipping. If launch is in five weeks and samples have not left the warehouse, you are already late. Volume guidance: [how many UGC videos a brand needs](/essays/how-many-ugc-videos-does-brand-need) and [launch series of 10](/essays/how-many-videos-does-product-launch-need).",
    },
    {
      type: "h2",
      text: "What can you do while you wait?",
    },
    {
      type: "p",
      text: "Interview customers, gather proof assets, set up tracking links and decide who owns review. Pricing and format: [UGC series cost](/essays/how-much-does-ugc-video-series-cost), [UGC vs traditional](/essays/is-ugc-cheaper-than-traditional-video-production) and [services](/#services).",
    },
    {
      type: "cta",
      lead: "Need a 10-video UGC series on a clear 4–6 week plan? Let's walk through timing, samples and scope on a free discovery call.",
      button: "Book a free discovery call",
      href: "/contact",
    },
  ],
};

export default post;
