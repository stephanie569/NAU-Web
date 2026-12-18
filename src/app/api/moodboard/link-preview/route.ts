import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type Preview = {
  url: string;
  title: string;
  image: string;
};

function isPublic(url: URL) {
  if (url.protocol !== "https:" && url.protocol !== "http:") return false;
  const host = url.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) return false;
  if (/^(10\.|127\.|0\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)) return false;
  return true;
}

function youtubeId(url: URL) {
  if (url.hostname === "youtu.be") return url.pathname.slice(1).split("/")[0] || "";
  if (!url.hostname.endsWith("youtube.com") && !url.hostname.endsWith("youtube-nocookie.com")) return "";
  if (url.pathname === "/watch") return url.searchParams.get("v") ?? "";
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts[0] === "shorts" || parts[0] === "embed" || parts[0] === "live") return parts[1] ?? "";
  return "";
}

function metaContent(html: string, property: string) {
  const escaped = property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const first = new RegExp(
    `<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']+)["']`,
    "i",
  ).exec(html);
  const second = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${escaped}["']`,
    "i",
  ).exec(html);
  return (first?.[1] || second?.[1] || "").replaceAll("&amp;", "&").replaceAll("&quot;", '"');
}

function absoluteImage(image: string, page: URL) {
  if (!image) return "";
  try {
    return new URL(image, page).toString();
  } catch {
    return "";
  }
}

async function readPage(url: URL): Promise<Preview> {
  const response = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(7000),
    headers: {
      "user-agent": "Mozilla/5.0 (compatible; nau-studio; +https://naustudio.org)",
      accept: "text/html,application/json",
    },
  });
  if (!response.ok) throw new Error("That link didn’t answer.");
  const finalUrl = new URL(response.url);
  if (!isPublic(finalUrl)) throw new Error("That link isn’t public.");
  const html = (await response.text()).slice(0, 250_000);
  return {
    url: finalUrl.toString(),
    title: metaContent(html, "og:title") || finalUrl.hostname,
    image: absoluteImage(metaContent(html, "og:image"), finalUrl),
  };
}

export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("url")?.trim() ?? "";
  let target: URL;
  try {
    target = new URL(raw);
  } catch {
    return NextResponse.json({ error: "Paste a full link." }, { status: 400 });
  }
  if (!isPublic(target)) {
    return NextResponse.json({ error: "Paste a public link." }, { status: 400 });
  }

  const video = youtubeId(target);
  if (video && /^[\w-]{6,}$/.test(video)) {
    return NextResponse.json({
      url: target.toString(),
      title: "YouTube",
      image: `https://i.ytimg.com/vi/${video}/hqdefault.jpg`,
    } satisfies Preview);
  }

  try {
    if (target.hostname.endsWith("tiktok.com")) {
      const oembed = await fetch(
        `https://www.tiktok.com/oembed?url=${encodeURIComponent(target.toString())}`,
        { signal: AbortSignal.timeout(7000) },
      );
      if (oembed.ok) {
        const data = (await oembed.json()) as { title?: string; thumbnail_url?: string };
        return NextResponse.json({
          url: target.toString(),
          title: data.title || "TikTok",
          image: data.thumbnail_url || "",
        } satisfies Preview);
      }
    }
    return NextResponse.json(await readPage(target));
  } catch {
    return NextResponse.json({
      url: target.toString(),
      title: target.hostname.replace(/^www\./, ""),
      image: "",
    } satisfies Preview);
  }
}
