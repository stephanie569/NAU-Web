import type { BlogPost } from "@/lib/blog-types";

const post: BlogPost = {
  slug: "audited-50-startup-websites-10-mistakes",
  title:
    "I audited 50 product brand sites. Same 10 fails, every time.",
  excerpt:
    "Fifty brand sites across outdoor, travel and consumer goods. Same conversion habits: vague headlines, weak proof, cluttered heroes.",
  date: "July 18, 2026",
  category: "Go-to-Market",
  image: "/images/blog/blog-32-50-websites.jpg",
  metaDescription:
    "Ten recurring mistakes on product brand websites, and how to fix hero clarity, proof and conversion paths before you spend on traffic.",
  relatedSlugs: [
    "why-startup-websites-fail-first-10-seconds",
    "landing-page-review-helping-hurting-conversions",
    "product-doesnt-have-marketing-problem-clarity-problem",
    "website-audit-three-changes-double-conversion",
  ],
  content: [
    {
      type: "p",
      text: "After fifty brand sites across outdoor, travel, and consumer goods, the surprises ran out early. The same fails showed up with the reliability of a timetable, which is impressive for chaos and less impressive for conversion.",
    },
    {
      type: "p",
      text: "Traffic is rarely the first problem. Clarity is. Sites ask visitors to decode category jargon, hunt for proof, and guess the next step. Paid media then amplifies confusion at a premium. Fix the page before you buy more people to bounce from it.",
    },
    {
      type: "h2",
      text: "Why we say this (stats and proof)",
    },
    {
      type: "p",
      text: "You can run the same audit without trusting our fifty — start with free tools. [Similarweb](https://www.similarweb.com/) shows traffic shape and top pages; [Semrush](https://www.semrush.com/) shows which landing pages earn organic visits; [Google Trends](https://trends.google.com/trends/) checks whether your hero language matches real demand. For UX and conversion patterns that keep showing up in research, use [Baymard Institute](https://baymard.com/) and [Nielsen Norman Group](https://www.nngroup.com/). Then open the [Meta Ads Library](https://www.facebook.com/ads/library/) and [TikTok Creative Center](https://ads.tiktok.com/business/creativecenter) and ask whether paid creative is clearer than the homepage it sends people to. [HubSpot’s State of Marketing](https://www.hubspot.com/state-of-marketing) is useful context on how often teams scale spend before fixing the page.",
    },
    {
      type: "ul",
      items: [
        "[Similarweb](https://www.similarweb.com/) — free-tier traffic and top-page audit for competitor sites.",
        "[Semrush](https://www.semrush.com/) — organic landing pages and keyword clarity checks.",
        "[Baymard Institute](https://baymard.com/) / [NN/g](https://www.nngroup.com/) — research baselines on homepage clarity and trust.",
        "[Meta Ads Library](https://www.facebook.com/ads/library/) — compare ad clarity to the site that receives the click.",
      ],
    },
    {
      type: "h2",
      text: "Bad vs good homepage habits",
    },
    {
      type: "table",
      headers: ["Area", "Bad", "Good"],
      rows: [
        [
          "Headline",
          "Vague mission poetry",
          "Who it is for + outcome in one line",
        ],
        [
          "Hero",
          "Stock collage + five CTAs",
          "One visual job, one primary action",
        ],
        [
          "Proof",
          "“Trusted by teams” with no names",
          "Specific results, logos, or quotes with context",
        ],
        [
          "Offer",
          "Feature list as the story",
          "Problem, outcome, then features as support",
        ],
        [
          "Nav / CTA",
          "Everything is equally urgent",
          "One clear path; secondary links stay secondary",
        ],
      ],
    },
    {
      type: "p",
      text: "**Bad outdoor brand:** hero says “Adventure awaits” over a generic trail photo, CTA buried under three competing buttons. **Good outdoor brand:** names the use case (all-day weather comfort), shows the product in that condition, and one shop or find-a-dealer path — closer to [Patagonia](https://www.patagonia.com/) or [REI](https://www.rei.com/) than to a moodboard.",
    },
    {
      type: "p",
      text: "**Bad travel / hospitality site:** room galleries that look like every OTA listing, with pricing and booking three clicks deep. **Good hospitality site:** removes booking anxiety first (neighbourhood, timing, what to expect), then a single book path — study [Airbnb](https://www.airbnb.com/) for job clarity, not for module density. Same rooms. Different reason to trust.",
    },
    {
      type: "h2",
      text: "How to fix the site before you buy traffic",
    },
    {
      type: "ol",
      items: [
        "Rewrite the hero in customer language: who, what outcome, why now.",
        "Cut to one primary CTA above the fold. Move the rest below or into nav.",
        "Add proof within one scroll: result, named customer, or specific constraint you solved.",
        "Remove decorative sections that do not answer “why us” or “what next.”",
        "Run a five-minute stranger test: can they explain the offer and next step without coaching?",
        "Only then increase spend. Measure conversion, not just sessions.",
      ],
    },
    {
      type: "callout",
      title: "The expensive pattern",
      text: "Beautiful site, unclear offer, rising ad budget. That is not a growth plan. It is an amplifier for ambiguity.",
    },
    {
      type: "p",
      text: "Related: [why startup websites fail in the first 10 seconds](/essays/why-startup-websites-fail-first-10-seconds) and [landing page reviews that help or hurt](/essays/landing-page-review-helping-hurting-conversions).",
    },
    {
      type: "takeaway",
      text: "The same ten fails keep showing up because clarity is harder than design. Fix the message before you buy more eyes.",
    },
    {
      type: "cta",
      lead: "Want a clarity audit of your site against these fails — or a second opinion before you raise ad spend? Free discovery call first.",
      button: "Book a free discovery call",
      href: "/contact",
    },
  ],
};

export default post;
