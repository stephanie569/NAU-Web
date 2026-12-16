const HOST = "https://graph.facebook.com/v21.0";

export type InstagramMedia = {
  id: string;
  kind: "Reel" | "Post";
  caption: string;
  image: string;
  href: string;
  when: string;
  likes: number;
  comments: number;
};

export type InstagramHealth = {
  connected: true;
  username: string;
  followers: number;
  newFollowers: number | null;
  newLikes: number | null;
  dayLabel: string;
  note: string;
  media: InstagramMedia[];
};

export type InstagramStatus =
  | InstagramHealth
  | { connected: false; reason: "missing" | "error"; message: string };

type Insight = {
  name?: string;
  total_value?: { value?: number };
  values?: Array<{ value?: number; end_time?: string }>;
};

function dayBounds() {
  const end = new Date();
  const start = new Date(end);
  start.setHours(0, 0, 0, 0);
  return { since: Math.floor(start.getTime() / 1000), until: Math.floor(end.getTime() / 1000) };
}

function insightValue(row: Insight | undefined) {
  if (!row) return null;
  if (typeof row.total_value?.value === "number") return row.total_value.value;
  const last = row.values?.[row.values.length - 1];
  return typeof last?.value === "number" ? last.value : null;
}

function insightDay(row: Insight | undefined) {
  const last = row?.values?.[row.values.length - 1]?.end_time;
  if (!last) return "Today";
  const date = new Date(last);
  if (Number.isNaN(date.getTime())) return "Today";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

async function graph(path: string, token: string) {
  const url = new URL(`${HOST}/${path}`);
  url.searchParams.set("access_token", token);
  const response = await fetch(url, { cache: "no-store" });
  const body = (await response.json()) as { error?: { message?: string } };
  if (!response.ok || body.error) {
    throw new Error(body.error?.message || "Instagram didn't return this account.");
  }
  return body;
}

export async function instagramHealth(): Promise<InstagramStatus> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;
  if (!token || !userId) {
    return {
      connected: false,
      reason: "missing",
      message: "Instagram isn't connected yet.",
    };
  }

  try {
    const { since, until } = dayBounds();
    const [profile, insightsBody, mediaBody] = await Promise.all([
      graph(
        `${userId}?fields=username,followers_count`,
        token,
      ) as Promise<{ username?: string; followers_count?: number }>,
      graph(
        `${userId}/insights?metric=follower_count,likes&period=day&metric_type=total_value&since=${since}&until=${until}`,
        token,
      ) as Promise<{ data?: Insight[] }>,
      graph(
        `${userId}/media?fields=id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp,like_count,comments_count&limit=18`,
        token,
      ) as Promise<{
        data?: Array<{
          id: string;
          caption?: string;
          media_type?: string;
          media_product_type?: string;
          media_url?: string;
          thumbnail_url?: string;
          permalink?: string;
          timestamp?: string;
          like_count?: number;
          comments_count?: number;
        }>;
      }>,
    ]);

    const rows = insightsBody.data ?? [];
    const followers = rows.find((row) => row.name === "follower_count");
    const likes = rows.find((row) => row.name === "likes");
    const media = (mediaBody.data ?? []).map((item) => {
      const posted = item.timestamp ? new Date(item.timestamp) : null;
      return {
        id: item.id,
        kind: item.media_product_type === "REELS" || item.media_type === "VIDEO" ? ("Reel" as const) : ("Post" as const),
        caption: (item.caption || "Untitled").replace(/\s+/g, " ").trim(),
        image: item.thumbnail_url || item.media_url || "",
        href: item.permalink || "https://www.instagram.com/",
        when: posted && !Number.isNaN(posted.getTime())
          ? posted.toLocaleDateString("en-GB", { day: "numeric", month: "short" })
          : "",
        likes: item.like_count ?? 0,
        comments: item.comments_count ?? 0,
      };
    });

    return {
      connected: true,
      username: profile.username || "Instagram",
      followers: profile.followers_count ?? 0,
      newFollowers: insightValue(followers),
      newLikes: insightValue(likes),
      dayLabel: insightDay(likes) === "Today" ? insightDay(followers) : insightDay(likes),
      note: "Instagram finishes a day's numbers after the day ends, and new followers are only counted on accounts with at least 100 followers.",
      media,
    };
  } catch (error) {
    return {
      connected: false,
      reason: "error",
      message: error instanceof Error ? error.message : "Instagram didn't return this account.",
    };
  }
}
