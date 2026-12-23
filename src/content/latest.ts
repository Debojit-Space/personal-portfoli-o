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

export type Post = {
  href: string;
  /** The title, or the opening of the post on X. */
  text: string;
  /** Date or length, shown under the text. */
  note: string;
  /** 720 by 405 pixels. Leave out for posts on X, which show their text instead. */
  image?: string;
};

/*
 * The five most recent posts from each account, newest first.
 * These are entered by hand: replace the oldest when something new is out.
 */
const x = (id: string) => `https://x.com/dkbanik/status/${id}`;
const video = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const substack = (slug: string) => `https://debojit.substack.com/p/${slug}`;

export const xPosts: Post[] = [
  { href: x("2135645315915206735"), text: "Never thought reaching 300 followers in X would be that tough. Next Target 🎯 500", note: "23 December 2026" },
  { href: x("2135641983377133871"), text: "#KRISHCA finally the long waited news", note: "23 December 2026" },
  { href: x("2135638904518910257"), text: "There's so much work to do, so many ideas in mind. AI literally is making me work more. Claude is working in the background while I am looking into charts n businesses", note: "23 December 2026" },
  { href: x("2135629089755344961"), text: "Knowledge Marine #KMEW bags a ₹443 crore maintenance dredging order from Paradip Port Authority, FY28 to FY30.", note: "23 December 2026" },
  { href: x("2134684903224811572"), text: "I uploaded 6 months of my trades and it told me what kind of trader I am. I never told it my strategy. It still worked out that I'm a Stage 2 Trend Rider: few wins, big winners, losers cut early.", note: "20 December 2026" },
];

export const videos: Post[] = [
  { href: video("cDgDOiTVy-A"), text: "MCP Server explained: why AI can't just call your API", note: "20 min", image: mcp },
  { href: video("1k5h54Id1R4"), text: "How I ordered food using ChatGPT (Zomato + MCP Server)", note: "12 min", image: food },
  { href: video("4ihhQGE9Pu0"), text: "NotebookLM update: directly edit slide decks", note: "6 min", image: slides },
  { href: video("U9BNP9ihmf8"), text: "How to use Google NotebookLM for studying and research", note: "10 min", image: study },
  { href: video("xIkgvTykupg"), text: "Spring AI filter expressions: filter by metadata, keep semantic relevance", note: "13 min", image: filter },
];

export const substackPosts: Post[] = [
  { href: substack("the-art-of-non-doership-part-1"), text: "The art of non-doership (part 1)", note: "21 June 2026", image: nonDoership },
  { href: substack("your-mind-has-a-quantum-state-and"), text: "Your mind has a ‘quantum state’ and you're collapsing it every second", note: "29 March 2026", image: quantumState },
  { href: substack("how-the-ego-traps-you-in-a-victim"), text: "How the ego traps you in a victim mindset", note: "20 December 2025", image: victimMindset },
  { href: substack("the-foundation-of-discipline-cultivating"), text: "The foundation of discipline: cultivating sankalpa (resolve)", note: "13 October 2025", image: sankalpa },
  { href: substack("generating-relevant-movies-from-a"), text: "Generating relevant movies from a PDF using Spring AI", note: "1 October 2025", image: movies },
];
