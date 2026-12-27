import { Link } from "react-router-dom";
import type { Project } from "@/content/projects";

/** The buttons and links under a project: live page, code, games page and the article about building it. */
export const ProjectLinks = ({ name, live, liveLabel = "Try it live", code, article, game }: Project) => (
  <div className="links">
    {live && <a className="btn full" href={live} aria-label={`${liveLabel}: ${name}`}>{liveLabel}</a>}
    {code && <a href={code} aria-label={`View code: ${name}`}>View code</a>}
    {game && <Link to="/games">See it in Games</Link>}
    {article && <Link to={article}>How I built it</Link>}
  </div>
);

export const ProjectPicture = ({ image, live }: Pick<Project, "image" | "live">) => {
  const picture = <img src={image.src} width={image.width} height={image.height} loading="lazy" alt="" />;
  return live
    ? <a className="shot plain" href={live} tabIndex={-1} aria-hidden="true">{picture}</a>
    : <div className="shot">{picture}</div>;
};

export const LiveBadge = () => <span className="live">Live</span>;
