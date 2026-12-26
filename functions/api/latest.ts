import type { Env } from "../_env";
import { loadLatest } from "../_latest";

/** The newest posts for the homepage rows. */
export const onRequestGet: PagesFunction<Env> = async ({ env }) =>
  Response.json(await loadLatest(env), { headers: { "Cache-Control": "public, max-age=60" } });
