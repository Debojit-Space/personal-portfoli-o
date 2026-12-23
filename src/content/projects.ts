import screener from "@/assets/screener.jpg";
import promptcraft from "@/assets/promptcraft.jpg";
import chat from "@/assets/chat.jpg";

export type Project = {
  /** When the project's code was first added to GitHub, as YYYY-MM-DD. */
  date: string;
  name: string;
  summary: string;
  madeWith: string;
  /** Leave out until the project has a page people can open; it adds the "Live" badge and button. */
  live?: string;
  code?: string;
  /** Path of an article on this site about building it. */
  article?: string;
  image: { src: string; width: number; height: number };
};

/** Newest first. The timeline groups them by year. */
export const projects: Project[] = [
  {
    date: "2025-08-20",
    name: "Personal Assistance Chatbot",
    summary: "Answers questions about me and my work, using the content of this website as its source.",
    madeWith: "Cloudflare Workers AI, Llama and RAG",
    live: "https://chat.debojitbanik.com",
    code: "https://github.com/Debojit-Space/PortfolioChatApp",
    image: { src: chat, width: 820, height: 512 },
  },
  {
    date: "2025-08-09",
    name: "Prompt Craft",
    summary:
      "A 20-question game that teaches prompting: make the AI say the target answer without using the word yourself.",
    madeWith: "Cloudflare, OpenAI and Vite",
    live: "https://promptcraft-1th.pages.dev/",
    code: "https://github.com/Debojit-Space/PromptCraft",
    image: { src: promptcraft, width: 1200, height: 750 },
  },
  {
    date: "2025-08-01",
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
