import type { Latest } from "../src/content/post-types";
import type { XPost } from "../src/content/x-posts";
import { X_POSTS_KEY, type Env } from "./_env";
import { loadFeed, parseSubstack, parseVideos, SUBSTACK_FEED, YOUTUBE_FEED } from "./_feeds";

/** The newest posts. A new `version` checks YouTube and Substack again right away. */
export const loadLatest = async ({ SITE_KV }: Env, version?: string): Promise<Latest> => {
  const [videos, substackPosts, xPosts] = await Promise.all([
    loadFeed(SITE_KV, "feed:youtube", YOUTUBE_FEED, parseVideos, version),
    loadFeed(SITE_KV, "feed:substack", SUBSTACK_FEED, parseSubstack, version),
    SITE_KV?.get<XPost[]>(X_POSTS_KEY, "json").catch(() => null) ?? null,
  ]);
  return { videos, substackPosts, xPosts };
};
