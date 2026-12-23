import { BsSubstack } from "react-icons/bs";
import { FaXTwitter } from "react-icons/fa6";
import avatarX from "@/assets/latest/avatar-x.jpg";
import avatarChannel from "@/assets/latest/avatar-channel.jpg";
import type { Article, Video } from "@/content/post-types";
import { X_HANDLE, xPostTime, xPostUrl, type XPost } from "@/content/x-posts";

/* Cards that look like posts embedded from each site. They are plain links, so no outside scripts load. */

const Avatar = ({ src }: { src: string }) => <img className="av" src={src} width={112} height={112} loading="lazy" alt="" />;
const Cover = ({ src }: { src: string }) => <img src={src} width={720} height={405} loading="lazy" alt="" />;

const withHashtags = (text: string) =>
  text.split(/(#\w+)/).map((part, i) => (part.startsWith("#") ? <i key={i}>{part}</i> : part));

export const XCard = ({ id, text, pinned, image, video, quote }: XPost) => (
  <li>
    <a className="plain em x" href={xPostUrl(id)}>
      <div className="by">
        <Avatar src={avatarX} />
        <div>
          <b>
            Debojit
            <svg className="ok" viewBox="0 0 22 22" role="img" aria-label="Verified account">
              <path d="M20.4 11c0-.8-.5-1.5-1.300-1.900.3-.8.4-1.600-.1-2.300-.5-.7-1.300-1-2.200-.9-.1-.9-.5-1.600-1.200-2.100-.7-.4-1.600-.4-2.400 0C12.700 3 12 2.500 11 2.500S9.300 3 8.800 3.800c-.8-.4-1.700-.4-2.400 0-.7.5-1.100 1.200-1.200 2.100-.9-.1-1.700.2-2.200.9-.5.7-.4 1.500-.1 2.300C2.100 9.500 1.600 10.200 1.600 11s.5 1.500 1.300 1.900c-.3.8-.4 1.600.1 2.300.5.7 1.300 1 2.200.9.1.9.5 1.600 1.200 2.100.7.4 1.600.4 2.400 0 .5.800 1.200 1.300 2.200 1.300s1.700-.5 2.200-1.300c.8.4 1.700.4 2.400 0 .7-.5 1.100-1.200 1.200-2.100.9.1 1.700-.2 2.200-.9.5-.7.4-1.500.1-2.300.8-.4 1.300-1.100 1.300-1.900z" />
              <path d="M7 11.300l2.700 2.700 5.300-5.700" />
            </svg>
          </b>
          <span>@{X_HANDLE}{pinned && " · Pinned"}</span>
        </div>
        <FaXTwitter className="logo" aria-hidden="true" />
      </div>
      <p className={image ? "tx" : "tx big"}>{withHashtags(text)}</p>
      {quote && <div className="qt"><b>{quote.name}</b> <span>{quote.handle}</span><p>{quote.text}</p></div>}
      {image && <div className="md"><Cover src={image} />{video && <PlayIcon />}</div>}
      <span className="tm">{xPostTime(id)}</span>
      <span className="go">Read more on X</span>
    </a>
  </li>
);

const PlayIcon = () => (
  <svg className="pl" viewBox="0 0 68 48" aria-hidden="true">
    <rect width="68" height="48" rx="13" />
    <path d="M27 14v20l18-10z" />
  </svg>
);

export const VideoCard = ({ href, title, date, length, image }: Video) => (
  <li>
    <a className="plain em yt" href={href}>
      <div className="md"><Cover src={image} /><PlayIcon />{length && <span className="ln">{length}</span>}</div>
      <div className="by">
        <Avatar src={avatarChannel} />
        <div><b>{title}</b><span>Debojit · {date}</span></div>
      </div>
    </a>
  </li>
);

export const SubstackCard = ({ href, title, subtitle, date, image }: Article) => (
  <li>
    <a className="plain em ss" href={href}>
      <div className="by">
        <Avatar src={avatarChannel} />
        <div><b>Debojit’s Newsletter</b><span>{date}</span></div>
        <BsSubstack className="logo" aria-hidden="true" />
      </div>
      <div className="md"><Cover src={image} /></div>
      <b className="ti">{title}</b>
      <p>{subtitle}</p>
      <span className="go">Read on Substack</span>
    </a>
  </li>
);
