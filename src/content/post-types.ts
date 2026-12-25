import type { XPost } from "./x-posts";

/** A YouTube video or a Substack post. Images are 720 by 405 pixels. */
export type Video = { href: string; title: string; date: string; length?: string; image: string };
export type Article = { href: string; title: string; subtitle: string; date: string; image: string };

/** What /api/latest sends. A list is null when it could not be loaded. */
export type Latest = { videos: Video[] | null; substackPosts: Article[] | null; xPosts: XPost[] | null };
