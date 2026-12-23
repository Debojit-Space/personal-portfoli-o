import { imageKey, X_IMAGE_PATH, type Env } from "../../_env";

const MAX_BYTES = 1_000_000;

/** Saves a picture for a post. The admin page sends a 720 by 405 JPEG. */
export const onRequestPost: PagesFunction<Env> = async ({ request, env: { SITE_KV } }) => {
  if (!SITE_KV) return Response.json({ error: "Storage isn't connected yet." }, { status: 503 });
  if (Number(request.headers.get("Content-Length")) > MAX_BYTES) return Response.json({ error: "That picture is too big." }, { status: 413 });
  const bytes = new Uint8Array(await request.arrayBuffer());
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (!isJpeg || bytes.length > MAX_BYTES) return Response.json({ error: "That picture can't be used." }, { status: 400 });
  const id = crypto.randomUUID();
  await SITE_KV.put(imageKey(id), bytes);
  return Response.json({ image: X_IMAGE_PATH + id });
};
