import type { ChatKnowledge, SyncedKnowledge } from "../src/content/chat-knowledge";
import { CHAT_KEY, type Env } from "./_env";

/** The content of the website as it is deployed now, written by the build. */
export const readSite = async (env: Env, request: Request) => {
  const response = await env.ASSETS.fetch(new URL("/chat-knowledge.json", request.url));
  if (!response.ok || !response.headers.get("Content-Type")?.includes("json")) throw new Error("chat-knowledge.json is missing");
  return response.json<ChatKnowledge>();
};

/** The chatbot's copy, or null before the first sync. */
export const readSynced = async (env: Env) => (await env.SITE_KV?.get<SyncedKnowledge>(CHAT_KEY, "json")) ?? null;
