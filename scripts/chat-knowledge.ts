import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { build } from "esbuild";
import type { Plugin } from "vite";
import type { ChatKnowledge } from "../src/content/chat-knowledge";

const SITE = "https://debojitbanik.com";

const entry = `
  import { createElement } from "react";
  import { renderToStaticMarkup } from "react-dom/server";
  import Experience from "@/components/ExperienceSection";
  export { projects } from "@/content/projects";
  export { games } from "@/content/games";
  export { articles, articlePath } from "@/content/articles";
  export { email, social } from "@/content/social";
  export const experience = renderToStaticMarkup(createElement(Experience));
`;

type Content = {
  projects: { date: string; name: string; summary: string; madeWith: string; live?: string; code?: string; article?: string }[];
  games: { name: string; about: string[]; play: string }[];
  articles: { category: string; file: string; title: string; topic: string; date: string; summary: string }[];
  articlePath: (article: Content["articles"][number]) => string;
  email: string;
  social: Record<string, string>;
  experience: string;
};

/** Turns the experience section into plain lines, one per job title or bullet. */
const toText = (html: string) =>
  html
    .replace(/<a [\s\S]*?<\/a>/g, "")
    .replace(/<li>(?!<p)/g, "\n- ")
    .replace(/<\/(h2|h3|p|div|ul|dt)>/g, (tag) => (tag === "</dt>" ? ": " : "\n"))
    .replace(/<small>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
    .replace(/\n\s*\n+/g, "\n")
    .trim();

/** Collects the site's content from its source files. */
const readKnowledge = async (root: string): Promise<ChatKnowledge> => {
  const src = path.join(root, "src");
  const { outputFiles } = await build({
    stdin: { contents: entry, resolveDir: src, loader: "tsx" },
    bundle: true,
    write: false,
    format: "cjs",
    platform: "node",
    jsx: "automatic",
    alias: { "@": src },
    loader: { ".jpg": "empty", ".png": "empty", ".webp": "empty", ".svg": "empty", ".pdf": "empty" },
  });
  const loaded = { exports: {} as Content };
  new Function("module", "exports", "require", outputFiles[0].text)(loaded, loaded.exports, createRequire(path.join(root, "package.json")));
  const { projects, games, articles, articlePath, email, social, experience } = loaded.exports;
  const read = async (file: string) => (await readFile(path.join(src, "content", file), "utf8")).trim();

  return {
    facts: await read("chatbot-facts.md"),
    experience: toText(experience),
    projects: projects.map(({ date, name, summary, madeWith, live, code, article }) => ({
      date, name, summary, madeWith, live, code, article: article && SITE + article,
    })),
    games: games.map(({ name, about, play }) => ({ name, about: about.join(" "), play })),
    links: { website: SITE, email, ...social },
    articles: await Promise.all(
      articles.map(async (a) => ({
        title: a.title, topic: a.topic, date: a.date, summary: a.summary,
        url: SITE + articlePath(a),
        text: await read(`${a.category}/${a.file}.md`),
      })),
    ),
  };
};

/** Adds /chat-knowledge.json to each build. */
export const chatKnowledge = (): Plugin => {
  let root = "";
  return {
    name: "chat-knowledge",
    apply: "build",
    configResolved: (config) => { root = config.root; },
    async generateBundle() {
      this.emitFile({ type: "asset", fileName: "chat-knowledge.json", source: JSON.stringify(await readKnowledge(root)) });
    },
  };
};
