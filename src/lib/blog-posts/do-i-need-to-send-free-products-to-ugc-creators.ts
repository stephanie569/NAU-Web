import type { BlogPost } from "@/lib/blog-types";

const post: BlogPost = {
  slug: "do-i-need-to-send-free-products-to-ugc-creators",
  title: "Do I need to send free products to UGC creators?",
  excerpt:
    "Usually yes for physical products — and the samples belong in your budget, not buried inside the creative fee.",
  date: "November 19, 2026",
  category: "Content",
  image: "/images/blog/blog-84-ugc-product-samples.png",
  metaDescription:
    "Do I need to send free products to UGC creators? Physical vs digital, how many units, shipping and customs, and budgeting samples separately.",
  relatedSlugs: [
    "how-much-does-ugc-video-series-cost",
    "how-much-does-ugc-video-cost",
    "what-affects-ugc-video-series-price",
    "are-usage-rights-included-in-ugc-pricing",
  ],
  content: [
    {
      type: "p",
      text: "Yes — if the product is physical, you almost always need to send free product samples to UGC creators so they can film real use, unboxing and demos. Digital products are different: access, accounts or promo codes usually replace a parcel. Samples are typically excluded from creative fees; at nau the Full cycle · UGC package (€1,000 excl. VAT, 10 videos, 4–6 weeks) does not include product cost or shipping.",
    },
    {
      type: "p",
      text: "This sounds administrative until shoot week arrives and the only unit is stuck in customs. Then it becomes a timeline, quality and relationship problem.",
    },
    {
      type: "h2",
      text: "Why do UGC creators need the actual product?",
    },
    {
      type: "p",
      text: "Because fake demos read as fake. Texture, packaging, size and real use are the point of UGC. Without the product in hand, you get talking-head claims instead of proof.",
    },
    {
      type: "h2",
      text: "How many units should I send — and who pays shipping?",
    },
    {
      type: "p",
      text: "Map units to roles: unbox, in-use demo, and at least one backup. Confirm SKU, size, shade and packaging language before you ship. Budget shipping and customs as your line items. Ship early enough that tracking clears before creative lock. For digital products, test login or codes before shoot week.",
    },
    {
      type: "h2",
      text: "Should samples be included in the UGC price?",
    },
    {
      type: "p",
      text: "Usually no — and that is fine if you plan for it. Treating samples as \"included\" often means the quote was padded or the provider will cut corners on units. See [what affects series price](/essays/what-affects-ugc-video-series-price) and [UGC series cost](/essays/how-much-does-ugc-video-series-cost).",
    },
    {
      type: "h2",
      text: "What happens if samples arrive late?",
    },
    {
      type: "table",
      headers: ["Sample issue", "What to plan"],
      rows: [
        ["Late shipping", "Ship before kickoff creative lock; add buffer"],
        ["Customs hold", "Correct paperwork; avoid last-minute international sends"],
        ["Wrong variant / size", "Confirm SKU in writing before dispatch"],
        ["Too few units", "Map unbox / use / backup roles up front"],
        ["Digital access fails", "Test login; name a support contact"],
      ],
    },
    {
      type: "p",
      text: "Free products are not a substitute for paying creators. Related: [usage rights](/essays/are-usage-rights-included-in-ugc-pricing), [per-video cost](/essays/how-much-does-ugc-video-cost) and [services](/#services).",
    },

    {
      type: "cta",
      lead: "Planning a UGC series and want sample counts, timeline and scope clear before anything ships? Book a free discovery call.",
      button: "Book a free discovery call",
      href: "/contact",
    },
  ],
};

export default post;
