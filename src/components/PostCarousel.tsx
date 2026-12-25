import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Props = { label: string; more: string; moreHref: string; lead: ReactNode; children: ReactNode };

/** A full-width row of cards that scrolls sideways, with arrows. Children are <li> cards. */
const PostCarousel = ({ label, more, moreHref, lead, children }: Props) => {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const list = track.current;
    if (!list) return;
    setAtStart(list.scrollLeft < 4);
    setAtEnd(list.scrollLeft + list.clientWidth > list.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (cards: number) => {
    const list = track.current;
    const [first, second] = list?.children ?? [];
    if (!list || !(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return;
    list.scrollBy({ left: cards * (second.offsetLeft - first.offsetLeft) });
  };

  return (
    <div className="car" role="group" aria-label={label}>
      <div className="ctl">
        {lead}
        <a className="all" href={moreHref}>{more}</a>
        <button type="button" aria-label={`Previous, ${label}`} disabled={atStart} onClick={() => move(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" aria-label={`Next, ${label}`} disabled={atEnd} onClick={() => move(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      <ul ref={track} onScroll={update}>{children}</ul>
    </div>
  );
};

export default PostCarousel;
