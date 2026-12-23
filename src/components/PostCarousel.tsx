import { useRef, useState } from "react";
import type { Post } from "@/content/latest";

type Props = { label: string; posts: Post[]; more: string; moreHref: string };

const PostCarousel = ({ label, posts, more, moreHref }: Props) => {
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  const go = (index: number) => {
    const list = track.current;
    list?.scrollTo({ left: index * list.clientWidth });
  };

  const onScroll = () => {
    const list = track.current;
    if (list) setCurrent(Math.round(list.scrollLeft / list.clientWidth));
  };

  return (
    <div className="car" role="group" aria-label={label}>
      <ul ref={track} onScroll={onScroll}>
        {posts.map(({ href, text, note, image }) => (
          <li key={href}>
            <a className={image ? "plain" : "plain quote"} href={href}>
              {image && <img src={image} width={720} height={405} loading="lazy" alt="" />}
              <strong>{text}</strong>
              <span>{note}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="ctl">
        <button type="button" aria-label={`Previous, ${label}`} disabled={current === 0} onClick={() => go(current - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <span>{current + 1} of {posts.length}</span>
        <button type="button" aria-label={`Next, ${label}`} disabled={current === posts.length - 1} onClick={() => go(current + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
        <a href={moreHref}>{more}</a>
      </div>
    </div>
  );
};

export default PostCarousel;
