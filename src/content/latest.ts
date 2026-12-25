import type { Article, Video } from "./post-types";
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

/*
 * The site gets new videos and Substack posts by itself (functions/api/latest.ts). These lists show
 * until that answer arrives, or if it fails. For posts in both places the entry here is used,
 * because it has a video length and an image that loads from this site.
 */
const video = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const substack = (slug: string) => `https://debojit.substack.com/p/${slug}`;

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
