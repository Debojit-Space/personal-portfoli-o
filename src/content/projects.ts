import screener from "@/assets/screener.jpg";
import taazaKhabar from "@/assets/taaza-khabar-play.jpg";
import promptcraft from "@/assets/promptcraft.jpg";
import chat from "@/assets/chat.jpg";
import traderDna from "@/assets/trader-dna.jpg";

export type Kind = "games" | "tools" | "ai";

/** The sections projects are grouped into, in the order the tabs show them. */
export const kinds: { id: Kind; label: string }[] = [
  { id: "games", label: "Games" },
  { id: "tools", label: "Tools" },
  { id: "ai", label: "AI" },
];

export const kindLabel = (kind: Kind) => kinds.find((k) => k.id === kind)?.label ?? "";

export type Project = {
  /** Which section the project belongs to. */
  kind: Kind;
  /** When the project was first published, as YYYY-MM-DD. */
  date: string;
  name: string;
  summary: string;
  madeWith: string;
  /** Leave out until the project has a page people can open; it adds the "Live" badge and button. */
  live?: string;
  /** Text of the live button, if not "Try it live". */
  liveLabel?: string;
  code?: string;
  /** Path of an article on this site about building it. */
  article?: string;
  /** Set for games, to link to the games page. */
  game?: boolean;
  image: { src: string; width: number; height: number };
};

/** Newest first. The timeline groups them by year. */
export const projects: Project[] = [
  {
    date: "2026-12-27",
    kind: "tools",
    name: "Trader DNA",
    summary:
      "Upload a broker tradebook and find out what kind of trader you are. It reads your trades in your browser, so your data never leaves your device.",
    madeWith: "Claude and plain JavaScript",
    live: "https://debojitbanik.com/tools/trader-dna/",
    code: "https://github.com/Debojit-Space/trader-dna",
    article: "/tech-blogs/how-i-built-trader-dna",
    image: { src: traderDna, width: 1200, height: 750 },
  },
  {
    date: "2026-12-22",
    kind: "games",
    name: "Taaza Khabar",
    summary:
      "A calm newspaper round through an Indian village. Ride past the houses and throw each paper to its doorstep.",
    madeWith: "Claude and Three.js",
    live: "https://debojitbanik.com/games/taaza-khabar/",
    liveLabel: "Play it now",
    article: "/tech-blogs/how-i-built-taaza-khabar",
    game: true,
    image: { src: taazaKhabar, width: 1200, height: 750 },
  },
  {
    date: "2025-08-20",
    kind: "ai",
    name: "Personal Assistance Chatbot",
    summary: "Answers questions about me and my work, using the content of this website as its source.",
    madeWith: "Cloudflare Workers AI and Gemma 4",
    live: "https://chat.debojitbanik.com",
    code: "https://github.com/Debojit-Space/PortfolioChatApp",
    article: "/tech-blogs/how-i-built-my-chatbot",
    image: { src: chat, width: 1200, height: 750 },
  },
  {
    date: "2025-08-09",
    kind: "games",
    name: "Prompt Craft",
    summary:
      "A 20-question game that teaches prompting: make the AI say the target answer without using the word yourself.",
    madeWith: "React, Cloudflare Workers AI and Llama",
    live: "https://promptcraft-1th.pages.dev/",
    code: "https://github.com/Debojit-Space/PromptCraft",
    article: "/tech-blogs/how-i-built-prompt-craft",
    image: { src: promptcraft, width: 1200, height: 750 },
  },
  {
    date: "2025-08-01",
    kind: "tools",
    name: "Screener Query Assistant",
    summary:
      "Turns plain questions into working Screener queries, so you can filter stocks without learning the syntax.",
    madeWith: "n8n, OpenAI, Pinecone, LlamaIndex and Lovable",
    live: "https://screener-spark.lovable.app/",
    code: "https://github.com/Debojit-Space/screener-spark",
    article: "/tech-blogs/building-a-financial-screener-query",
    image: { src: screener, width: 720, height: 450 },
  },
];
