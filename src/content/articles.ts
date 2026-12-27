/** In the order the homepage shows them. */
export const topics = ["Tech", "Spirituality", "Finance"] as const;

export type Topic = (typeof topics)[number];

export interface Article {
  /** Folder and file name under src/content, which is also the page address. */
  category: string;
  file: string;
  topic: Topic;
  title: string;
  summary: string;
  /** Day the article was first added to the site (YYYY-MM-DD). */
  date: string;
  minutes: number;
}

/** Newest first. Add an entry here for each new Markdown file. */
export const articles: Article[] = [
  {
    category: "tech-blogs",
    file: "how-i-built-trader-dna",
    topic: "Tech",
    title: "How I built Trader DNA",
    summary: "A tool that reads any broker's tradebook in your browser and tells you what kind of trader you are.",
    date: "2026-12-27",
    minutes: 4,
  },
  {
    category: "tech-blogs",
    file: "how-i-built-my-chatbot",
    topic: "Tech",
    title: "How I built my chatbot",
    summary: "From a RAG chatbot in 2025 to one that runs on Gemma 4 and knows my whole website.",
    date: "2026-12-26",
    minutes: 3,
  },
  {
    category: "tech-blogs",
    file: "how-i-built-prompt-craft",
    topic: "Tech",
    title: "How I built Prompt Craft",
    summary: "The steps behind a game that teaches prompting, one exact answer at a time.",
    date: "2026-12-25",
    minutes: 3,
  },
  {
    category: "tech-blogs",
    file: "how-i-built-taaza-khabar",
    topic: "Tech",
    title: "How I built Taaza Khabar",
    summary: "The steps behind a calm newspaper delivery game, made by talking to Claude.",
    date: "2026-12-25",
    minutes: 4,
  },
  {
    category: "market-analysis",
    file: "hbl-engineering-analysis",
    topic: "Finance",
    title: "HBL Engineering: a niche defence and railway technology leader",
    summary: "What the FY25 annual report says about its batteries, fuzes and Kavach contracts.",
    date: "2025-09-05",
    minutes: 4,
  },
  {
    category: "tech-blogs",
    file: "building-a-financial-screener-query",
    topic: "Tech",
    title: "Building a financial screener query assistant",
    summary: "Using LlamaIndex, Pinecone and RAG to turn intent into Screener queries.",
    date: "2025-09-05",
    minutes: 4,
  },
  {
    category: "ancient-wisdom",
    file: "cave-explorer-guide",
    topic: "Spirituality",
    title: "Think deep, think wide: the cave explorer's guide to success",
    summary: "Why you need both the cave diver and the landscape scout.",
    date: "2025-09-05",
    minutes: 3,
  },
  {
    category: "market-analysis",
    file: "Praj Industries",
    topic: "Finance",
    title: "Praj Industries Limited",
    summary: "How a small ethanol plant supplier became a global bioeconomy company.",
    date: "2025-08-20",
    minutes: 11,
  },
  {
    category: "market-analysis",
    file: "Indian Railway Sector",
    topic: "Finance",
    title: "Indian railway sector at a glance",
    summary: "What Cosmic CRF, Jupiter Wagons, Texmaco and Titagarh have in common.",
    date: "2025-08-13",
    minutes: 4,
  },
];

/** The newest article of each topic, for the homepage. */
export const newestPerTopic = topics.flatMap((t) => articles.find((a) => a.topic === t) ?? []);

export const articlePath = (a: Article) => `/${a.category}/${encodeURIComponent(a.file)}`;

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
