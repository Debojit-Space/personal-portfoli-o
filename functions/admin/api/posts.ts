import { z } from "zod";
import { defaultXPosts, sortXPosts, type XPost } from "../../../src/content/x-posts";
import { imageKey, X_IMAGE_PATH, X_POSTS_KEY, type Env } from "../../_env";

const Posts = z.array(
  z.object({
    id: z.string().regex(/^\d{15,20}$/),
    text: z.string().trim().min(1).max(5000),
    pinned: z.boolean().optional(),
    image: z.string().regex(/^(\/latest\/[\w-]+\.jpg|\/api\/x-image\/[\w-]+)$/).optional(),
    video: z.boolean().optional(),
    quote: z.object({ name: z.string().max(100), handle: z.string().max(50), text: z.string().max(5000) }).optional(),
  }),
).min(1).max(30)
  .refine((posts) => new Set(posts.map(({ id }) => id)).size === posts.length)
  .refine((posts) => posts.filter(({ pinned }) => pinned).length <= 1);

const noStorage = () => Response.json({ error: "Storage isn't connected yet." }, { status: 503 });
const read = async (kv: KVNamespace) => (await kv.get<XPost[]>(X_POSTS_KEY, "json")) ?? defaultXPosts;

export const onRequestGet: PagesFunction<Env> = async ({ env: { SITE_KV } }) =>
  SITE_KV ? Response.json({ posts: sortXPosts(await read(SITE_KV)) }) : noStorage();

/** Replaces the whole list, and deletes uploaded pictures that no post uses any more. */
export const onRequestPut: PagesFunction<Env> = async ({ request, env: { SITE_KV } }) => {
  if (!SITE_KV) return noStorage();
  const { success, data } = Posts.safeParse(await request.json().catch(() => null));
  if (!success) return Response.json({ error: "Something in the list isn't valid, so nothing was saved." }, { status: 400 });

  const posts = sortXPosts(data as XPost[]);
  const before = await read(SITE_KV);
  await SITE_KV.put(X_POSTS_KEY, JSON.stringify(posts));

  const used = new Set(posts.map(({ image }) => image));
  const unused = before.flatMap(({ image }) => (image?.startsWith(X_IMAGE_PATH) && !used.has(image) ? [image] : []));
  await Promise.all(unused.map((image) => SITE_KV.delete(imageKey(image.slice(X_IMAGE_PATH.length)))));
  return Response.json({ posts });
};
