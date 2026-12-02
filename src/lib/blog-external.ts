/**
 * Preferred external companies / tools to link from essays when relevant.
 * Prefer active product URLs. Keep opinions honest: recommend when they fit,
 * not only when they funnel to nau.
 */
export const externalOffers = {
  insense: { name: "Insense", url: "https://insense.pro/" },
  hashtagPaid: { name: "#paid", url: "https://www.hashtagpaid.com/" },
  billo: { name: "Billo", url: "https://www.billo.app/" },
  trend: { name: "Trend", url: "https://www.trend.io/" },
  metaAdsLibrary: {
    name: "Meta Ads Library",
    url: "https://www.facebook.com/ads/library/",
  },
  tiktokCreativeCenter: {
    name: "TikTok Creative Center",
    url: "https://ads.tiktok.com/business/creativecenter",
  },
  nosto: { name: "Nosto", url: "https://www.nosto.com/" },
  nostoUgcImportance: {
    name: "Stackla / Nosto on UGC importance",
    url: "https://www.nosto.com/blog/user-generated-content-importance/",
  },
  masvUgcReport: {
    name: "MASV State of User-Generated Video 2024",
    url: "https://masv.io/blog/state-of-user-generated-video/",
  },
  nielsenInsights: {
    name: "Nielsen Insights",
    url: "https://www.nielsen.com/insights/",
  },
  hubspotStateOfMarketing: {
    name: "HubSpot State of Marketing",
    url: "https://www.hubspot.com/state-of-marketing",
  },
  similarweb: { name: "Similarweb", url: "https://www.similarweb.com/" },
  semrush: { name: "Semrush", url: "https://www.semrush.com/" },
  googleTrends: {
    name: "Google Trends",
    url: "https://trends.google.com/trends/",
  },
  baymard: { name: "Baymard Institute", url: "https://baymard.com/" },
  nngroup: { name: "Nielsen Norman Group", url: "https://www.nngroup.com/" },
  sparktoro: { name: "SparkToro", url: "https://sparktoro.com/" },
  firstRoundReview: {
    name: "First Round Review",
    url: "https://review.firstround.com/",
  },
  lennysNewsletter: {
    name: "Lenny's Newsletter",
    url: "https://www.lennysnewsletter.com/",
  },
  patagonia: { name: "Patagonia", url: "https://www.patagonia.com/" },
  wornWear: {
    name: "Patagonia Worn Wear",
    url: "https://wornwear.patagonia.com/",
  },
  airbnb: { name: "Airbnb", url: "https://www.airbnb.com/" },
  apple: { name: "Apple", url: "https://www.apple.com/" },
  appleHIG: {
    name: "Apple Human Interface Guidelines",
    url: "https://developer.apple.com/design/human-interface-guidelines/",
  },
  glossier: { name: "Glossier", url: "https://www.glossier.com/" },
  stripe: { name: "Stripe", url: "https://stripe.com/" },
} as const;

/** Markdown helper: [label](url) */
export function mdLink(label: string, url: string): string {
  return `[${label}](${url})`;
}
