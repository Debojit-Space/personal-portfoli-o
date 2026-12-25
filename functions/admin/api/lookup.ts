import { X_HANDLE, xPostUrl } from "../../../src/content/x-posts";
import type { Env } from "../../_env";
import { decode } from "../../_feeds";

/** Turns the snippet X gives for embedding into plain text, without the links it adds for pictures and quotes. */
export const postText = (html: string) =>
  decode((html.match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? "").replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, ""))
    .replace(/(\s*(https:\/\/t\.co\/\w+|pic\.(twitter|x)\.com\/\w+))+\s*$/, "")
    .trim();

/** Gets the text of one of the owner's posts, using X's free embed service. */
export const onRequestGet: PagesFunction<Env> = async ({ request }) => {
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!/^\d{15,20}$/.test(id)) return Response.json({ error: "That isn't a link to a post." }, { status: 400 });

  const query = new URLSearchParams({ url: xPostUrl(id), omit_script: "1", dnt: "true" });
  const response = await fetch(`https://publish.x.com/oembed?${query}`, { signal: AbortSignal.timeout(8000) }).catch(() => null);
  if (response?.status === 404) return Response.json({ error: "X can't find that post. Check the link." }, { status: 404 });
  const post = response?.ok ? await response.json<{ html?: string; author_url?: string }>().catch(() => null) : null;
  if (!post?.html) return Response.json({ error: "X didn't answer." }, { status: 502 });
  if (post.author_url?.split("/").pop()?.toLowerCase() !== X_HANDLE)
    return Response.json({ error: `That post isn't from @${X_HANDLE}.` }, { status: 400 });
  return Response.json({ text: postText(post.html) });
};
