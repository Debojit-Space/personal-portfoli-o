import traderDna from "@/assets/latest/x-trader-dna.jpg";
import kmew from "@/assets/latest/x-kmew.jpg";
import mcp from "@/assets/latest/yt-mcp.jpg";
import food from "@/assets/latest/yt-food.jpg";
import slides from "@/assets/latest/yt-notebooklm-slides.jpg";
import study from "@/assets/latest/yt-notebooklm-study.jpg";
import filter from "@/assets/latest/yt-spring-filter.jpg";
import nonDoership from "@/assets/latest/sub-non-doership.jpg";
import quantumState from "@/assets/latest/sub-quantum-state.jpg";
import victimMindset from "@/assets/latest/sub-victim-mindset.jpg";
import sankalpa from "@/assets/latest/sub-sankalpa.jpg";
import movies from "@/assets/latest/sub-spring-ai-movies.jpg";

/** A post on X. */
export type XPost = {
  href: string;
  text: string;
  time: string;
  pinned?: boolean;
  /** 720 by 405 pixels. */
  image?: string;
  video?: boolean;
  /** The post by someone else that this one quotes. */
  quote?: { name: string; handle: string; text: string };
};

/** A YouTube video or a Substack post. Images are 720 by 405 pixels. */
export type Video = { href: string; title: string; date: string; length: string; image: string };
export type Article = { href: string; title: string; subtitle: string; date: string; image: string };

/*
 * The five most recent posts from each account, newest first, with the pinned post first on X.
 * These are entered by hand: replace the oldest when something new is out.
 */
const x = (id: string) => `https://x.com/dkbanik/status/${id}`;
const video = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const substack = (slug: string) => `https://debojit.substack.com/p/${slug}`;

export const xPosts: XPost[] = [
  {
    href: x("2134684903224811572"), time: "9:48 PM · Dec 20, 2026", pinned: true, image: traderDna, video: true,
    text: "I uploaded 6 months of my trades and it told me what kind of trader I am.\n\nI never told it my strategy. It still worked out that I'm a Stage 2 Trend Rider: few wins, big winners, losers cut early.",
  },
  {
    href: x("2135645315915206735"), time: "1:24 PM · Dec 23, 2026",
    text: "Never thought reaching 300 followers in X would be that tough\n\nNext Target 🎯 500",
  },
  {
    href: x("2135641983377133871"), time: "1:11 PM · Dec 23, 2026",
    text: "#KRISHCA finally the long waited news",
    quote: {
      name: "StableAnalysis", handle: "@MK39117817",
      text: "Krishca Update: Plans now turning into commercial production.",
    },
  },
  {
    href: x("2135638904518910257"), time: "12:59 PM · Dec 23, 2026",
    text: "There's so much work to do, so many ideas in mind.\n\nAI literally is making me work more.\n\nClaude is working in the background while I am looking into charts n businesses",
  },
  {
    href: x("2135629089755344961"), time: "12:20 PM · Dec 23, 2026", image: kmew,
    text: "Knowledge Marine #KMEW bags a ₹443 crore maintenance dredging order from Paradip Port Authority, FY28 to FY30.\n\n👉 New order: ₹443 crore incl. GST, ~₹376 crore ex-GST\n\n👉 Q2 FY27 order book: ₹1,733 crore",
  },
];

export const videos: Video[] = [
  { href: video("cDgDOiTVy-A"), title: "MCP Server Explained: Why AI Can't Just Call Your API", date: "19 Dec 2026", length: "20:24", image: mcp },
  { href: video("1k5h54Id1R4"), title: "How I Ordered Food Using ChatGPT 🤯| (Zomato + MCP Server)", date: "18 Apr 2026", length: "11:59", image: food },
  { href: video("4ihhQGE9Pu0"), title: "NotebookLM Update: Directly EDIT Slide Decks!", date: "14 Mar 2026", length: "6:27", image: slides },
  { href: video("U9BNP9ihmf8"), title: "How to use Google NotebookLM for studying & research (Step-by-Step Guide)", date: "13 Feb 2026", length: "9:38", image: study },
  { href: video("xIkgvTykupg"), title: "Spring AI Filter Expression: Filter by metadata attributes keeping semantic relevance🚀 | Part 10", date: "29 Dec 2025", length: "12:45", image: filter },
];

export const substackPosts: Article[] = [
  { href: substack("the-art-of-non-doership-part-1"), title: "The Art of Non-Doership (Part 1)", subtitle: "I was thinking about guilt today.", date: "21 Jun 2026", image: nonDoership },
  { href: substack("your-mind-has-a-quantum-state-and"), title: "Your Mind Has a ‘Quantum State’ & You’re Collapsing It Every Second", subtitle: "Between unconscious living and constant judgment lies a hidden way of experiencing life.", date: "29 Mar 2026", image: quantumState },
  { href: substack("how-the-ego-traps-you-in-a-victim"), title: "How the Ego Traps You in a Victim Mindset", subtitle: "One might believe they are not playing the victim—but the ego could still be running the show.", date: "20 Dec 2025", image: victimMindset },
  { href: substack("the-foundation-of-discipline-cultivating"), title: "The Foundation of Discipline: Cultivating Sankalpa (Resolve)", subtitle: "How to build unshakeable discipline by harnessing the power of your subconscious mind", date: "13 Oct 2025", image: sankalpa },
  { href: substack("generating-relevant-movies-from-a"), title: "Generating Relevant Movies from a PDF Using Spring AI Tika, PGVector, and Semantic Search", subtitle: "How to ingest structured movie data from a PDF file and generate vector embeddings using Spring AI", date: "1 Oct 2025", image: movies },
];
