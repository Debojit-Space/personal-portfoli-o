import type { Latest } from "../../src/content/post-types";
import type { XPost } from "../../src/content/x-posts";
import { X_POSTS_KEY, type Env } from "../_env";
import { loadFeed, parseSubstack, parseVideos, SUBSTACK_FEED, YOUTUBE_FEED } from "../_feeds";

/** The newest posts for the homepage rows. */
export const onRequestGet: PagesFunction<Env> = async ({ env: { SITE_KV } }) => {
  const [videos, substackPosts, xPosts] = await Promise.all([
    loadFeed(SITE_KV, "feed:youtube", YOUTUBE_FEED, parseVideos),
    loadFeed(SITE_KV, "feed:substack", SUBSTACK_FEED, parseSubstack),
    SITE_KV?.get<XPost[]>(X_POSTS_KEY, "json").catch(() => null) ?? null,
  ]);
  const latest: Latest = { videos, substackPosts, xPosts };
  return Response.json(latest, { headers: { "Cache-Control": "public, max-age=60" } });
};
