import { listChanges, type ChatKnowledge, type ChatStatus, type SyncedKnowledge } from "../../../src/content/chat-knowledge";
import { readSite, readSynced } from "../../_chat";
import { CHAT_KEY, type Env } from "../../_env";
import { loadLatest } from "../../_latest";

const status = (synced: SyncedKnowledge | null, site: ChatKnowledge): Response => {
  const { articles, projects, games } = synced ?? site;
  const body: ChatStatus = {
    syncedAt: synced?.syncedAt ?? null,
    changes: synced ? listChanges(synced, site) : [],
    articles: articles.length,
    projects: projects.length,
    games: games.length,
  };
  return Response.json(body);
};

const failed = (error: unknown) => {
  console.error("Chatbot sync:", error);
  return Response.json({ error: "Couldn't read the website's content, so nothing was changed. Try again in a minute." }, { status: 502 });
};

const noStorage = () => Response.json({ error: "Storage isn't connected yet." }, { status: 503 });

/** When the chatbot was last synced, and what has changed on the website since. */
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.SITE_KV) return noStorage();
  try {
    return status(await readSynced(env), await readSite(env, request));
  } catch (error) {
    return failed(error);
  }
};

/** Saves the website's current content as the chatbot's copy, and checks the feeds for new posts. */
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.SITE_KV) return noStorage();
  try {
    const site = await readSite(env, request);
    const synced: SyncedKnowledge = { ...site, syncedAt: new Date().toISOString() };
    await env.SITE_KV.put(CHAT_KEY, JSON.stringify(synced));
    await loadLatest(env, synced.syncedAt);
    return status(synced, site);
  } catch (error) {
    return failed(error);
  }
};
