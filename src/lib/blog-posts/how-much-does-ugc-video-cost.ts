import type { BlogPost } from "@/lib/blog-types";

const post: BlogPost = {
  slug: "how-much-does-ugc-video-cost",
  title: "How much does a UGC video cost?",
  excerpt:
    "Per-video quotes look cheap until you add rights, samples and the brief. Here's how to read the real price.",
  date: "November 22, 2026",
  category: "Content",
  image: "/images/blog/blog-81-ugc-video-cost.jpg",
  metaDescription:
    "How much does a UGC video cost? Per-video vs package pricing, freelancers vs platforms vs studios, what's included, and sources on why UGC converts.",
  relatedSlugs: [
    "how-much-does-ugc-video-series-cost",
    "what-affects-ugc-video-series-price",
    "are-usage-rights-included-in-ugc-pricing",
    "do-i-need-to-send-free-products-to-ugc-creators",
  ],
  content: [
    {
      type: "p",
      text: "How much a UGC video costs depends on whether you buy one clip or a planned series, who makes it, and what sits outside the headline fee. Freelancers usually price per video, with strategy, revisions and usage rights as add-ons. [Platforms like Insense](https://insense.pro/), [#paid](https://www.hashtagpaid.com/) and [Billo](https://www.billo.app/) sell creator access at scale. Agencies and studios more often sell packages. For a concrete series reference, nau's Full cycle · UGC is **€1,000 excl. VAT** for research, a 60-day plan and 10 videos in 4–6 weeks.",
    },
    {
      type: "p",
      text: "Three quotes are rarely comparable until you line up brief ownership, rights, revisions and samples. A cheap clip with no brief is not the same product as a strategy-led piece.",
    },
    {
      type: "h2",
      text: "Why we say this",
    },
    {
      type: "p",
      text: "Buyers already lean on UGC before they spend. In [MASV's 2024 State of User-Generated Video](https://masv.io/blog/state-of-user-generated-video/) (survey with Dynata across creators, consumers and marketers in the US and UK), **85%** of consumers said they rely on user-generated video before buying, and **81%** said UGC video is more trustworthy than professionally made brand or influencer content. That is why a fuzzy brief is expensive even at a low per-video rate: you are funding footage people will trust — attached to the wrong offer.",
    },
    {
      type: "ul",
      items: [
        "[MASV × Dynata, 2024](https://masv.io/blog/state-of-user-generated-video/) — 85% rely on UGC video before purchase; 81% trust it more than brand/influencer film.",
        "[Meta Ads Library](https://www.facebook.com/ads/library/) — see what competitors run as UGC-style ads before you lock a per-video budget.",
        "[TikTok Creative Center](https://ads.tiktok.com/business/creativecenter) — top hooks by market; useful before you decide one-off vs series.",
        "[Nosto / Stackla UGC research](https://www.nosto.com/blog/user-generated-content-importance/) — peer content still reads as more authentic than brand content.",
      ],
    },
    {
      type: "h2",
      text: "Is per-video pricing cheaper than a package?",
    },
    {
      type: "p",
      text: "Per-video looks cheaper on a spreadsheet. Packages often win on total cost once you add briefing time, rights and the fact that one-offs rarely teach you which angle converts. See [UGC series cost](/essays/how-much-does-ugc-video-series-cost) and [what affects series price](/essays/what-affects-ugc-video-series-price). If your message is already sharp and you only need one asset, a strong freelancer or [Trend](https://www.trend.io/) / [Insense](https://insense.pro/) is often the better buy than a studio package.",
    },
    {
      type: "h2",
      text: "How do freelancers, platforms and studios price UGC differently?",
    },
    {
      type: "table",
      headers: ["", "Freelance creator", "UGC platform / marketplace", "Strategy-led studio"],
      rows: [
        [
          "Pricing shape",
          "Per video + add-ons",
          "Credits, packages or retainers",
          "Project with strategy included",
        ],
        [
          "Brief ownership",
          "You write it (or pay extra)",
          "Light brief; you still own the angle",
          "Research and positioning included",
        ],
        [
          "Usage rights",
          "Usually extra",
          "Often bundled, sometimes limited",
          "Organic included; paid separate",
        ],
        [
          "Worth promoting when",
          "Message is already clear",
          "You need many creators fast",
          "Positioning is still fuzzy",
        ],
      ],
    },
    {
      type: "h2",
      text: "What is usually included — and excluded?",
    },
    {
      type: "p",
      text: "Often included: filming, a basic edit, maybe captions. Often excluded or ambiguous: strategy, paid-ad rights, whitelisting, product samples/shipping, extra revision rounds and reshoots. Clarify [usage rights](/essays/are-usage-rights-included-in-ugc-pricing) and [samples](/essays/do-i-need-to-send-free-products-to-ugc-creators) in writing. MASV's same 2024 survey also found **47%** of creators who had work used in campaigns said it was used without permission — another reason rights should be priced, not assumed.",
    },
    {
      type: "h2",
      text: "When is a single UGC video worth buying?",
    },
    {
      type: "p",
      text: "When your message is already clear and you need one specific asset (a demo, a testimonial cut). Cross-check live creative on [Meta Ads Library](https://www.facebook.com/ads/library/) first so you are not inventing a format. If you still need to learn which angle works, buy a short series instead — or use [#paid](https://www.hashtagpaid.com/) / [Billo](https://www.billo.app/) for volume. Explore [services](/#services) if you want the full cycle; a discovery call is optional if a marketplace already fits.",
    },
    {
      type: "cta",
      lead: "Want ten UGC videos built on research and a 60-day plan — or a clear read on whether a single-video quote, freelancer or platform is enough? Free discovery call is one option.",
      button: "Book a free discovery call",
      href: "/contact",
    },
  ],
};

export default post;
