export type DropStory = {
  title: string;
  href: string;
  image: string;
  source: string;
  when: string;
  published: number;
};

const FEEDS = ["https://hypebeast.com/fashion/feed", "https://hypebeast.com/footwear/feed"];
const SKIP = /modder|emulator|teases/i;

function tag(block: string, name: string) {
  const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  if (!match) return "";
  return match[1].replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim();
}

function decode(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)));
}

function whenLabel(pubDate: string) {
  const date = new Date(pubDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function imageFrom(block: string) {
  const description = tag(block, "description");
  const match = description.match(/<img[^>]+src="([^"]+)"/i);
  return match ? decode(match[1]) : "";
}

function storiesFrom(xml: string): DropStory[] {
  return xml
    .split("<item>")
    .slice(1)
    .map((block) => {
      const title = decode(tag(block, "title")).replace(/<[^>]+>/g, "").trim();
      const href = decode(tag(block, "link")).trim();
      const published = new Date(tag(block, "pubDate"));
      return {
        title,
        href,
        image: imageFrom(block),
        source: "Hypebeast",
        when: whenLabel(tag(block, "pubDate")),
        published: published.getTime(),
      };
    })
    .filter((story) => story.title && story.href.startsWith("https://") && story.image.startsWith("https://") && !SKIP.test(story.title));
}

export async function latestDropStories(): Promise<DropStory[]> {
  try {
    const feeds = await Promise.all(
      FEEDS.map(async (url) => {
        const response = await fetch(url, { next: { revalidate: 60 * 60 * 24 } });
        if (!response.ok) return [];
        return storiesFrom(await response.text());
      }),
    );
    const seen = new Set<string>();
    return feeds
      .flat()
      .sort((a, b) => b.published - a.published)
      .filter((story) => {
        if (seen.has(story.href)) return false;
        seen.add(story.href);
        return true;
      })
      .slice(0, 12);
  } catch {
    return [];
  }
}
