import type { BlogPost } from "@/lib/blog-types";

const post: BlogPost = {
  slug: "what-affects-ugc-video-series-price",
  title: "What affects the price of a UGC video series?",
  excerpt:
    "Video count is the obvious line item. Strategy, rights, samples and revisions are the ones that move the real number.",
  date: "November 21, 2026",
  category: "Content",
  image: "/images/blog/blog-82-ugc-price-drivers.png",
  metaDescription:
    "What affects the price of a UGC video series? Cost drivers: volume, strategy, usage rights, samples, revisions and location — plus what to ask on a quote.",
  relatedSlugs: [
    "how-much-does-ugc-video-series-cost",
    "how-much-does-ugc-video-cost",
    "are-usage-rights-included-in-ugc-pricing",
    "do-i-need-to-send-free-products-to-ugc-creators",
  ],
  content: [
    {
      type: "p",
      text: "What affects the price of a UGC video series is mostly volume, whether strategy is included, usage rights, product samples, revisions, who appears on camera, and whether you film at home or on location. Providers quote differently, but those drivers show up on almost every serious proposal. As a reference, nau's Full cycle · UGC is €1,000 excl. VAT for research, a 60-day plan and 10 videos in 4–6 weeks.",
    },
    {
      type: "p",
      text: "The useful skill is reading a quote like a product brief: what is in scope, what is assumed, and what will appear as a surprise invoice later.",
    },
    {
      type: "h2",
      text: "What are the main cost drivers of a UGC series?",
    },
    {
      type: "table",
      headers: ["Driver", "Why it changes the price", "What to ask"],
      rows: [
        [
          "Number of videos",
          "Setup amortises across a batch; low volume keeps unit cost high",
          "Per video or for the set? Does volume change the rate?",
        ],
        [
          "Strategy and research",
          "Audit, personas and messaging take real hours before filming",
          "Who owns the brief? Is positioning included?",
        ],
        [
          "Usage rights",
          "Organic, paid ads, website and duration are different licences",
          "Which channels, how long, organic vs paid?",
        ],
        [
          "Product samples",
          "Units, shipping and customs sit outside most creative fees",
          "How many units, and who pays shipping?",
        ],
        [
          "Revisions / location",
          "Edit rounds and travel are different cost lines from a phone shoot",
          "How many rounds? Any on-location fee?",
        ],
      ],
    },
    {
      type: "h2",
      text: "Why does strategy change the quote so much?",
    },
    {
      type: "p",
      text: "Because without it, you are paying someone to guess. Research and positioning cost time up front and save re-shoots later. That is why series packages that include strategy can look higher than a freelance day rate — and still be cheaper overall. More on [series pricing](/essays/how-much-does-ugc-video-series-cost) and [per-video cost](/essays/how-much-does-ugc-video-cost).",
    },
    {
      type: "h2",
      text: "How do rights and samples move the price?",
    },
    {
      type: "p",
      text: "Organic posting is not the same as paid ads. If the quote is silent, assume you have not bought paid use — see [usage rights](/essays/are-usage-rights-included-in-ugc-pricing). Samples are usually your cost; plan them like a line item — [free products for creators](/essays/do-i-need-to-send-free-products-to-ugc-creators).",
    },
    {
      type: "h2",
      text: "What questions should you ask before you sign?",
    },
    {
      type: "p",
      text: "What is included in strategy? Which rights, for how long? How many revision rounds? Who ships samples? What is a revision vs a reshoot? On-location vs UGC-style? Then compare apples to apples. [Services](/#services) if you want a scoped full cycle.",
    },
    {
      type: "cta",
      lead: "Want help reading a UGC series quote — or a clear scope for ten videos with research and a 60-day plan? Start with a free discovery call.",
      button: "Book a free discovery call",
      href: "/contact",
    },
  ],
};

export default post;
