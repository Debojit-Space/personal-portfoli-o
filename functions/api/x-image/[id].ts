import { imageKey, type Env } from "../../_env";

/** A picture uploaded on the admin page. */
export const onRequestGet: PagesFunction<Env, "id"> = async ({ env, params }) => {
  const picture = await env.SITE_KV?.get(imageKey(String(params.id)), "stream");
  if (!picture) return new Response("Not found", { status: 404 });
  return new Response(picture, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
};
