import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { BsSubstack } from "react-icons/bs";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";
import { useLatest } from "@/hooks/use-latest";
import PostCarousel from "./PostCarousel";
import { SubstackCard, VideoCard, XCard } from "./PostCards";

type Props = { reason: string; site: string; href: string; Icon: IconType; label: string; children: ReactNode };

const Channel = ({ reason, site, href, Icon, label, children }: Props) => (
  <PostCarousel
    label={label}
    more={`See more on ${site}`}
    moreHref={href}
    lead={
      <div className="who">
        <h3>{reason}</h3>
        <a className="btn" href={href}><Icon aria-hidden="true" />Follow me on {site}</a>
      </div>
    }
  >
    {children}
  </PostCarousel>
);

const FollowLinks = () => {
  const { videos, substackPosts, xPosts } = useLatest();
  return (
    <div className="follow">
      <Channel reason="For tech videos" site="YouTube" href="https://www.youtube.com/@debojit0603" Icon={FaYoutube} label="latest videos on YouTube">
        {videos.map((video) => <VideoCard key={video.href} {...video} />)}
      </Channel>
      <Channel reason="To know me a little better" site="Substack" href="https://substack.com/@dkbanik" Icon={BsSubstack} label="latest posts on Substack">
        {substackPosts.map((post) => <SubstackCard key={post.href} {...post} />)}
      </Channel>
      <Channel reason="For finance and markets" site="X" href="https://x.com/dkbanik" Icon={FaXTwitter} label="recent posts on X">
        {xPosts.map((post) => <XCard key={post.id} {...post} />)}
      </Channel>
    </div>
  );
};

export default FollowLinks;
