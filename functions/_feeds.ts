import type { Article, Video } from "../src/content/post-types";
import { SHOWN } from "../src/content/x-posts";

/* The "UULF" list holds a channel's full videos without Shorts. The rest is the channel id without "UC". */
export const YOUTUBE_FEED = "https://www.youtube.com/feeds/videos.xml?playlist_id=UULF18SQJdeY3lsKm7bWtd38_A";
export const SUBSTACK_FEED = "https://debojit.substack.com/feed";

const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—" };

export const decode = (text: string) =>
  text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) => {
    if (name) return NAMED[name] ?? all;
    const code = hex ? parseInt(hex, 16) : Number(dec);
    return code <= 0x10ffff ? String.fromCodePoint(code) : all;
  });

const field = (xml: string, tag: string) => {
  const found = xml.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1].trim() ?? "";
  return decode(found.replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1"));
};

const day = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric" });

export const parseVideos = (xml: string): Video[] =>
  xml.split("<entry>").slice(1, SHOWN + 1).flatMap((entry) => {
    const id = field(entry, "yt:videoId");
    const title = field(entry, "title");
    if (!/^[\w-]{11}$/.test(id) || !title) return [];
    return [{
      href: `https://www.youtube.com/watch?v=${id}`,
      title,
      date: day(field(entry, "published")),
      image: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    }];
  });

export const parseSubstack = (xml: string): Article[] =>
  xml.split("<item>").slice(1, SHOWN + 1).flatMap((item) => {
    const href = field(item, "link");
    const title = field(item, "title");
    if (!href.startsWith("https://debojit.substack.com/") || !title) return [];
    const picture = decode(item.match(/<enclosure url="([^"]+)"[^>]*type="image/)?.[1] ?? "");
    return [{
      href,
      title,
      subtitle: field(item, "description"),
      date: day(field(item, "pubDate")),
      image: picture && `https://substackcdn.com/image/fetch/w_720,h_405,c_fill,f_auto,q_auto:good/${encodeURIComponent(picture)}`,
    }];
  });

/**
 * Reads a feed, at most once every half hour. If the site doesn't answer, uses the last good copy.
 * A new `version` skips the half-hour wait once.
 */
export const loadFeed = async <T>(kv: KVNamespace | undefined, key: string, url: string, parse: (xml: string) => T[], version = "") => {
  const saved = await kv?.get(key).catch(() => null);
  try {
    const address = new URL(url);
    if (version) address.searchParams.set("v", version);
    const response = await fetch(address, {
      signal: AbortSignal.timeout(5000),
      cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": 1800, "300-599": 60 } },
    });
    if (!response.ok) throw new Error(`status ${response.status}`);
    const posts = parse(await response.text());
    if (!posts.length) throw new Error("no posts in the feed");
    const copy = JSON.stringify(posts);
    if (copy !== saved) await kv?.put(key, copy).catch(() => undefined);
    return posts;
  } catch (error) {
    console.error(`Could not load ${url}:`, error);
    return saved ? (JSON.parse(saved) as T[]) : null;
  }
};
