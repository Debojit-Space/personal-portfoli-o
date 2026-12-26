import { readSite, readSynced } from "../_chat";
import type { Env } from "../_env";
import { loadLatest } from "../_latest";

/** Everything the chatbot knows: the content from the last sync, and the newest posts. */
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const synced = await readSynced(env);
  const [site, latest] = await Promise.all([synced ?? readSite(env, request), loadLatest(env, synced?.syncedAt)]);
  return Response.json({ ...site, ...latest }, { headers: { "Cache-Control": "public, max-age=60" } });
};
