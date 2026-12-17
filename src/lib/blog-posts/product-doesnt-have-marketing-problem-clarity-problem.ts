import type { BlogPost } from "@/lib/blog-types";

const post: BlogPost = {
  slug: "product-doesnt-have-marketing-problem-clarity-problem",
  title:
    "You don't have a marketing problem. You have a clarity problem.",
  excerpt:
    "When growth stalls, founders buy ads. More often, customers still cannot explain what you do in one clear sentence.",
  date: "July 28, 2026",
  category: "Research & Positioning",
  image: "/images/blog/blog-01-clarity.jpg",
  metaDescription:
    "Why stalled startup growth is usually a clarity problem, not a marketing problem, and how to fix positioning and messaging before you spend more.",
  relatedSlugs: [
    "audited-50-startup-websites-10-mistakes",
    "why-startup-websites-fail-first-10-seconds",
    "product-positioning-framework-five-steps",
    "best-marketing-feels-like-product-design",
  ],
  content: [
    {
      type: "p",
      text: "When a product stops growing, the default move is more marketing. More channels. More creatives. More spend. Sometimes that is the right call. More often, marketing is being asked to paper over a product story that is still fuzzy, which is a bit like hiring a louder town crier for a map nobody can read.",
    },
    {
      type: "p",
      text: "If a stranger cannot explain what you do, who it is for, and why it matters after thirty seconds on your site, you do not have a distribution problem. You have a clarity problem. Paid media will only make the confusion travel faster.",
    },
    {
      type: "h2",
      text: "Why we say this (stats and proof)",
    },
    {
      type: "p",
      text: "This is a comprehension problem before it is a media problem. [Baymard Institute](https://baymard.com/) and [Nielsen Norman Group](https://www.nngroup.com/) keep showing that unclear offers and weak hierarchy kill conversion long before “creative fatigue.” [HubSpot’s State of Marketing](https://www.hubspot.com/state-of-marketing) is useful context on how teams still pour budget into channels while the message stays fuzzy. Before you buy more reach, audit the live field: [Similarweb](https://www.similarweb.com/) and [Semrush](https://www.semrush.com/) for who already earns traffic on clear landing pages; [Google Trends](https://trends.google.com/trends/) for whether the job you name is a real search; [Meta Ads Library](https://www.facebook.com/ads/library/) and [TikTok Creative Center](https://ads.tiktok.com/business/creativecenter) for whether competitor ads can state the offer in one line.",
    },
    {
      type: "ul",
      items: [
        "[Baymard Institute](https://baymard.com/) — research on why unclear offers and paths fail.",
        "[Nielsen Norman Group](https://www.nngroup.com/) — first-impression and comprehension patterns.",
        "[Similarweb](https://www.similarweb.com/) / [Semrush](https://www.semrush.com/) — see who earns visits with clearer pages.",
        "[Meta Ads Library](https://www.facebook.com/ads/library/) — free check: can a stranger name the job from the ad alone?",
      ],
    },
    {
      type: "h2",
      text: "Marketing problem vs clarity problem",
    },
    {
      type: "table",
      headers: ["Signal", "Bad diagnosis", "Good diagnosis"],
      rows: [
        [
          "Low conversion",
          "“Creative is tired”",
          "Offer still fuzzy; hero cannot name the job",
        ],
        [
          "High CAC",
          "“Wrong channel”",
          "Market understands you and still declines",
        ],
        [
          "Sales cycles drag",
          "“Need more nurture”",
          "No crisp decision frame or proof",
        ],
        [
          "Every channel fails",
          "“Need a new agency”",
          "Category story is shared and unclear",
        ],
        [
          "Team language",
          "Internal jargon on the homepage",
          "Customer sentences on the homepage",
        ],
      ],
    },
    {
      type: "p",
      text: "**Bad outdoor brand site:** mission poetry (“Adventure awaits”) and a feature grid. Visitors bounce because they cannot place the product. **Good outdoor brand site:** who it is for, the weather or trip problem, proof the gear survives it, one shop path — closer to how [Patagonia](https://www.patagonia.com/) or [REI](https://www.rei.com/) make the job legible. Same category. Different clarity.",
    },
    {
      type: "p",
      text: "**Bad SaaS:** “AI-native operating system for modern teams.” **Good SaaS:** “Stop losing decisions in email” (or whatever the real wedge is) with a screenshot of that outcome — the same discipline [Stripe](https://stripe.com/) uses when the homepage names a job, not a vibe. Clarity is a constraint. Constraint is what makes marketing cheap.",
    },
    {
      type: "h2",
      text: "How to fix clarity before you spend",
    },
    {
      type: "ol",
      items: [
        "Ask five outsiders to explain your offer after 30 seconds on the homepage. Record the gaps.",
        "Rewrite the hero in their words: who, outcome, why now. Cut adjectives.",
        "Add one proof within one scroll that would survive “says who?”",
        "Align ads, sales deck, and onboarding to the same sentence.",
        "Freeze new channel experiments until conversion and comprehension improve.",
        "Only then increase spend. Amplify clarity, do not rent confusion.",
      ],
    },
    {
      type: "callout",
      title: "Quick test",
      text: "If three teammates write three different one-liners, the market will write a fourth: “I’m not sure.” Fix the sentence before you buy more eyes.",
    },
    {
      type: "p",
      text: "Related: [I audited 50 product brand sites](/essays/audited-50-startup-websites-10-mistakes), [why startup websites fail in the first 10 seconds](/essays/why-startup-websites-fail-first-10-seconds), and the [5-step positioning framework](/essays/product-positioning-framework-five-steps).",
    },
    {
      type: "takeaway",
      text: "Marketing amplifies. Clarity decides whether amplification helps. Fix the sentence first.",
    },
    {
      type: "cta",
      lead: "Want a clarity pass on your homepage and offer before the next media spend — or a second opinion that the message is already sharp enough? Free discovery call first.",
      button: "Book a free discovery call",
      href: "/contact",
    },
  ],
};

export default post;
