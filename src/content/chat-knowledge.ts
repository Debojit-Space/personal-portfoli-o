/** What the website tells the chatbot. The build writes it to /chat-knowledge.json (scripts/chat-knowledge.ts). */
export type ChatKnowledge = {
  facts: string;
  experience: string;
  projects: { name: string; date: string; summary: string; madeWith: string; live?: string; code?: string; article?: string }[];
  games: { name: string; about: string; play: string }[];
  links: Record<string, string>;
  articles: { title: string; topic: string; date: string; summary: string; url: string; text: string }[];
};

/** The copy the chatbot uses, saved by the Sync button on the admin page. */
export type SyncedKnowledge = ChatKnowledge & { syncedAt: string };

/** What the admin page shows about the chatbot. */
export type ChatStatus = { syncedAt: string | null; changes: string[]; articles: number; projects: number; games: number };

const compare = <T>(label: string, before: T[], after: T[], name: (item: T) => string) => {
  const old = new Map(before.map((item) => [name(item), JSON.stringify(item)]));
  const lines = after.flatMap((item) => {
    const saved = old.get(name(item));
    old.delete(name(item));
    return saved === undefined ? [`New ${label}: ${name(item)}`] : saved === JSON.stringify(item) ? [] : [`Updated ${label}: ${name(item)}`];
  });
  return [...lines, ...[...old.keys()].map((gone) => `Removed ${label}: ${gone}`)];
};

/** Lists in plain words how the website differs from the chatbot's copy. */
export const listChanges = (before: ChatKnowledge, after: ChatKnowledge) => [
  ...compare("article", before.articles, after.articles, (a) => a.title),
  ...compare("project", before.projects, after.projects, (p) => p.name),
  ...compare("game", before.games, after.games, (g) => g.name),
  ...(before.experience === after.experience ? [] : ["Updated experience"]),
  ...(before.facts === after.facts ? [] : ["Updated facts about you"]),
  ...(JSON.stringify(before.links) === JSON.stringify(after.links) ? [] : ["Updated links"]),
];
