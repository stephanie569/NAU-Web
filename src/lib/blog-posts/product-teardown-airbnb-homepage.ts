import type { BlogPost } from "@/lib/blog-types";

const post: BlogPost = {
  slug: "product-teardown-airbnb-homepage",
  title: "Airbnb's homepage: what I'd change (and why)",
  excerpt:
    "A respectful teardown of Airbnb’s homepage: what works for clarity and trust, what to tighten, and principles startups can reuse.",
  date: "July 4, 2026",
  category: "Go-to-Market",
  image: "/images/blog/blog-21-airbnb.jpg",
  metaDescription:
    "Product teardown of Airbnb’s homepage: clarity, trust, and conversion lessons startups can apply without copying marketplace complexity.",
  relatedSlugs: [
    "why-startup-websites-fail-first-10-seconds",
    "landing-page-review-helping-hurting-conversions",
    "audited-50-startup-websites-10-mistakes",
  ],
  content: [
    {
      type: "p",
      text: "[Airbnb](https://www.airbnb.com/)’s homepage is a masterclass in category ownership, and still has tradeoffs worth studying. Open [airbnb.com](https://www.airbnb.com/) yourself before you copy anything. Teardowns are useful when they extract principles startups can use, not when they dunk on brands that have already earned their place. Airbnb can afford complexity most early products should not imitate. That gap is the lesson.",
    },
    {
      type: "p",
      text: "Read the homepage as a decision surface for a cold visitor: what already works for job clarity and trust, what I would tighten for learning value, and how to translate the principles into a startup site that is not a marketplace.",
    },
    {
      type: "h2",
      text: "Why we say this (stats and proof)",
    },
    {
      type: "p",
      text: "Homepage clarity is a researched problem, not a taste debate. [Baymard Institute](https://baymard.com/) and [Nielsen Norman Group](https://www.nngroup.com/) keep publishing evidence that visitors need a clear job and a dominant action in seconds — density without that job is just decoration. Benchmark Airbnb against [Booking.com](https://www.booking.com/) or [Vrbo](https://www.vrbo.com/) with free tools: [Similarweb](https://www.similarweb.com/) for traffic shape, [Semrush](https://www.semrush.com/) for organic landing pages, and [Google Trends](https://trends.google.com/trends/) for category demand. For hospitality creative that actually runs paid, check the [Meta Ads Library](https://www.facebook.com/ads/library/) and [TikTok Creative Center](https://ads.tiktok.com/business/creativecenter).",
    },
    {
      type: "ul",
      items: [
        "[Airbnb](https://www.airbnb.com/) — official homepage; run the cold-visitor test yourself.",
        "[Baymard Institute](https://baymard.com/) — e-commerce and UX research on clarity and conversion.",
        "[Nielsen Norman Group](https://www.nngroup.com/) — homepage and first-impression research.",
        "[Similarweb](https://www.similarweb.com/) / [Semrush](https://www.semrush.com/) — free-tier ways to compare travel sites without guessing.",
      ],
    },
    {
      type: "h2",
      text: "What works vs what startups should not copy blindly",
    },
    {
      type: "table",
      headers: ["Area", "Bad copy (early startup)", "Good lesson from Airbnb"],
      rows: [
        [
          "Job clarity",
          "Vague lifestyle poetry",
          "Search and stay intent are obvious fast",
        ],
        [
          "Trust",
          "Adjective claims with no context",
          "Visual proof of places and stays as the product",
        ],
        [
          "Complexity",
          "Copy every module because Airbnb has it",
          "Earn modules after the core job converts",
        ],
        [
          "Primary action",
          "Five equal CTAs",
          "One dominant path: find a stay",
        ],
        [
          "Cold visitor",
          "Assume brand awareness",
          "Still answer “what is this?” without a lecture",
        ],
      ],
    },
    {
      type: "p",
      text: "**Bad startup imitation:** rebuild Airbnb’s density on day one (categories, inspiration rails, loyalty prompts) before anyone understands your offer. **Good translation:** borrow the discipline of a clear job and a dominant action — the same discipline [Stripe](https://stripe.com/) uses on a much quieter homepage. Hospitality brands should remove booking anxiety first. Consumer brands should show the product in the job, not a collage of vibes.",
    },
    {
      type: "h2",
      text: "Principles to steal for your homepage",
    },
    {
      type: "ol",
      items: [
        "Name the job above the fold in language a stranger uses.",
        "Make one primary action dominate. Secondary paths stay secondary.",
        "Show the product as proof, not stock metaphor.",
        "Cut modules you have not earned. Density is a privilege of fit.",
        "Test with a cold visitor: can they say what you do and what to click next in ten seconds?",
        "Only then add inspiration, categories, or loyalty layers.",
      ],
    },
    {
      type: "p",
      text: "Related: [why startup websites fail in the first 10 seconds](/essays/why-startup-websites-fail-first-10-seconds) and [landing page reviews that help or hurt](/essays/landing-page-review-helping-hurting-conversions).",
    },
    {
      type: "takeaway",
      text: "Steal Airbnb’s clarity discipline, not its complexity. Earn density after the core job converts.",
    },
    {
      type: "cta",
      lead: "Want a teardown of your homepage against the same clarity bar — or a second opinion before you copy a marketplace layout? Free discovery call first.",
      button: "Book a free discovery call",
      href: "/contact",
    },
  ],
};

export default post;
