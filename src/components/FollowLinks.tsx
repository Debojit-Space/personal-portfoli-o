import { BsSubstack } from "react-icons/bs";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";
import { substackPosts, videos, xPosts } from "@/content/latest";
import PostCarousel from "./PostCarousel";

const channels = [
  {
    reason: "For finance and markets", site: "X", href: "https://x.com/dkbanik", Icon: FaXTwitter,
    posts: xPosts, label: "recent posts on X",
  },
  {
    reason: "For tech videos", site: "YouTube", href: "https://www.youtube.com/@debojit0603", Icon: FaYoutube,
    posts: videos, label: "latest videos on YouTube",
  },
  {
    reason: "To know me a little better", site: "Substack", href: "https://substack.com/@dkbanik", Icon: BsSubstack,
    posts: substackPosts, label: "latest posts on Substack",
  },
];

const FollowLinks = () => (
  <ul className="follow">
    {channels.map(({ reason, site, href, Icon, posts, label }) => (
      <li key={href}>
        <p>{reason}</p>
        <a className="btn" href={href}><Icon aria-hidden="true" />Follow me on {site}</a>
        <PostCarousel label={label} posts={posts} more={`See more on ${site}`} moreHref={href} />
      </li>
    ))}
  </ul>
);

export default FollowLinks;
