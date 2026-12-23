/*
 * Shared by the site, the admin page and the functions in /functions.
 * The posts below show until the first change is saved on the admin page (/admin).
 */

/** A post on X. The number at the end of its address is its id, which also holds the time it was posted. */
export type XPost = {
  id: string;
  text: string;
  pinned?: boolean;
  /** 720 by 405 pixels: a file in public/latest, or one uploaded on the admin page. */
  image?: string;
  video?: boolean;
  /** The post by someone else that this one quotes. */
  quote?: { name: string; handle: string; text: string };
};

export const X_HANDLE = "dkbanik";

/** How many posts each row on the homepage shows. */
export const SHOWN = 5;

export const xPostUrl = (id: string) => `https://x.com/${X_HANDLE}/status/${id}`;

/** Such as "1:24 PM · Dec 23, 2026", in Indian time. */
export const xPostTime = (id: string) => {
  const posted = new Date(Number((BigInt(id) >> BigInt(22)) + BigInt(1288834974657)));
  const timeZone = "Asia/Kolkata";
  const time = posted.toLocaleTimeString("en-US", { timeZone, hour: "numeric", minute: "2-digit" });
  const date = posted.toLocaleDateString("en-US", { timeZone, day: "numeric", month: "short", year: "numeric" });
  return `${time} · ${date}`;
};

/** The pinned post first, then the newest. */
export const sortXPosts = (posts: XPost[]) =>
  [...posts].sort((a, b) => Number(b.pinned ?? false) - Number(a.pinned ?? false) || (BigInt(b.id) > BigInt(a.id) ? 1 : -1));

export const defaultXPosts: XPost[] = [
  {
    id: "2134684903224811572", pinned: true, image: "/latest/x-trader-dna.jpg", video: true,
    text: "I uploaded 6 months of my trades and it told me what kind of trader I am.\n\nI never told it my strategy. It still worked out that I'm a Stage 2 Trend Rider: few wins, big winners, losers cut early.",
  },
  {
    id: "2135645315915206735",
    text: "Never thought reaching 300 followers in X would be that tough\n\nNext Target 🎯 500",
  },
  {
    id: "2135641983377133871",
    text: "#KRISHCA finally the long waited news",
    quote: {
      name: "StableAnalysis", handle: "@MK39117817",
      text: "Krishca Update: Plans now turning into commercial production.",
    },
  },
  {
    id: "2135638904518910257",
    text: "There's so much work to do, so many ideas in mind.\n\nAI literally is making me work more.\n\nClaude is working in the background while I am looking into charts n businesses",
  },
  {
    id: "2135629089755344961", image: "/latest/x-kmew.jpg",
    text: "Knowledge Marine #KMEW bags a ₹443 crore maintenance dredging order from Paradip Port Authority, FY28 to FY30.\n\n👉 New order: ₹443 crore incl. GST, ~₹376 crore ex-GST\n\n👉 Q2 FY27 order book: ₹1,733 crore",
  },
];
