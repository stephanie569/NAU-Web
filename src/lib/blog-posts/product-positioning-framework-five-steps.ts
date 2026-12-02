import type { BlogPost } from "@/lib/blog-types";

const post: BlogPost = {
  slug: "product-positioning-framework-five-steps",
  title: "Product positioning: a 5-step framework with examples",
  excerpt:
    "If you can't say who it's for and what it beats, your website can't either.",
  date: "November 28, 2026",
  category: "Research & Positioning",
  image: "/images/blog/blog-75-positioning-framework.jpg",
  metaDescription:
    "A practical product positioning framework in 5 steps: best-fit customer, alternatives, unique value, proof and messaging — with public tools to validate language and competitors.",
  relatedSlugs: [
    "how-id-reposition-your-startup-in-60-minutes",
    "product-doesnt-have-marketing-problem-clarity-problem",
    "what-is-organic-go-to-market",
  ],
  content: [
    {
      type: "p",
      text: "Product positioning is the decision about who your product is for, what it is up against, and why it is the better choice for that specific person. A simple product positioning framework turns that into five steps: choose your best-fit customer, name the real alternatives, define your unique value, gather proof, and write messaging that makes the value obvious.",
    },
    {
      type: "p",
      text: "I start almost every client project here, before headlines or video. When founders say marketing is not working, the content is often fine — the positioning underneath is vague.",
    },
    {
      type: "h2",
      text: "Why we say this (stats and proof)",
    },
    {
      type: "p",
      text: "Positioning fails in public, not in slide decks. Before you lock a headline, check how buyers already talk: [Google Trends](https://trends.google.com/trends/) for category language vs. your invented phrase, [Similarweb](https://www.similarweb.com/) or [Semrush](https://www.semrush.com/) for which competitors actually own traffic, and [Meta Ads Library](https://www.facebook.com/ads/library/) for the claims rivals pay to repeat. [HubSpot's State of Marketing](https://www.hubspot.com/state-of-marketing) keeps reminding teams that clear offers and audience focus beat more channels — read the current edition rather than recycling a year-old chart.",
    },
    {
      type: "callout",
      title: "What that means before you film",
      text: "If Trends shows nobody searches your clever category name, rewrite the frame. If Ads Library shows three competitors repeating the same claim, differentiate or lose on price. Positioning is a research output, not a brainstorm slogan.",
    },
    {
      type: "ul",
      items: [
        "[Google Trends](https://trends.google.com/trends/) — compare buyer language vs. internal jargon over 12–24 months.",
        "[Similarweb](https://www.similarweb.com/) / [Semrush](https://www.semrush.com/) — who already owns category traffic and keywords.",
        "[Meta Ads Library](https://www.facebook.com/ads/library/) — live claims competitors pay for; free competitive proof.",
        "[HubSpot State of Marketing](https://www.hubspot.com/state-of-marketing) — current report on offer clarity and channel focus.",
        "[April Dunford](https://www.aprildunford.com/) — practitioner framing on competitive alternatives (her book *Obviously Awesome* is the long form).",
      ],
    },
    {
      type: "h2",
      text: "What is product positioning (vs messaging and branding)?",
    },
    {
      type: "p",
      text: "Positioning is the internal decision: who it is for, what it replaces, why it is better. Messaging is how you say that to customers. Branding is how it looks and sounds. Get positioning right first; taglines come last. Consumer brands that nail this in public — [Patagonia](https://www.patagonia.com/) on values-led use cases, [Airbnb](https://www.airbnb.com/help) on stays as belonging — are useful study objects even if you are B2B: they name a job and an alternative, not a feature list.",
    },
    {
      type: "h2",
      text: "What are the 5 steps of a product positioning framework?",
    },
    {
      type: "ol",
      items: [
        "Who is your best-fit customer? Pick one primary buyer and the job they are hiring you for — not \"everyone who might pay.\"",
        "What are the real alternatives? Include doing nothing, spreadsheets and DIY — not only named competitors.",
        "What is your unique value? The capability only you have that matters for that job.",
        "What proof makes it believable? A demo, metric, customer clip or before/after — something a sceptic can check.",
        "Which market frame and messaging make it obvious? Homepage headline, subhead and one content angle that repeat the same decision.",
      ],
    },
    {
      type: "h2",
      text: "A quick before / after",
    },
    {
      type: "p",
      text: "Vague: \"The all-in-one platform for creative businesses.\" Clear: \"Classes, firings and clay in one schedule. Built for pottery studios.\" The second names who it is for and what it replaces. Related reading: [reposition in 60 minutes](/essays/how-id-reposition-your-startup-in-60-minutes) and [clarity problem, not marketing problem](/essays/product-doesnt-have-marketing-problem-clarity-problem).",
    },
    {
      type: "h2",
      text: "Why does positioning matter before content?",
    },
    {
      type: "p",
      text: "Video and [organic go-to-market](/essays/what-is-organic-go-to-market) amplify whatever you already believe. If the message is fuzzy, a series of 10 videos just repeats the fuzz. Work the five steps yourself, hire a strategist, or use a studio that includes research — nau's Full cycle · UGC (€1,000 excl. VAT) bundles positioning with a 60-day plan and 10 videos ([pricing](/essays/how-much-does-ugc-video-series-cost)), but a sharp freelancer plus Trends/Semrush is often enough if you already know the buyer. Then plan the [launch video series](/essays/how-many-videos-does-product-launch-need).",
    },
    {
      type: "cta",
      lead: "Want a second pair of eyes on customer, alternatives and message — or happy to run the five steps yourself with Trends and Ads Library? Discovery call optional either way.",
      button: "Book a discovery call",
      href: "/contact",
    },
  ],
};

export default post;
