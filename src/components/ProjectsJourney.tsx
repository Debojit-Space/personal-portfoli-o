import { useLayoutEffect, useRef, useState } from "react";
import { kindLabel, kinds, projects, type Kind } from "@/content/projects";
import { LiveBadge, ProjectLinks, ProjectPicture } from "./ProjectParts";

const monthAndYear = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

type Path = { width: number; height: number; d: string; dots: [number, number][] };

const OFFSET = 56;

/** Draws a curve down the middle that bends through one point per project, so each card has its date on the other side. */
const measure = (list: HTMLOListElement): Path | null => {
  if (window.innerWidth <= 800) return null;
  const width = list.clientWidth;
  const height = list.clientHeight;
  const dots = [...list.querySelectorAll(":scope > li")].map((li, i): [number, number] => [
    width / 2 + (i % 2 ? -OFFSET : OFFSET),
    (li as HTMLElement).offsetTop + (li as HTMLElement).offsetHeight / 2,
  ]);
  if (!dots.length) return null;
  let d = `M ${width / 2} 0`;
  let [px, py] = [width / 2, 0];
  for (const [x, y] of dots) {
    const mid = (py + y) / 2;
    d += ` C ${px} ${mid} ${x} ${mid} ${x} ${y}`;
    [px, py] = [x, y];
  }
  const mid = (py + height) / 2;
  d += ` C ${px} ${mid} ${width / 2} ${mid} ${width / 2} ${height}`;
  return { width, height, d, dots };
};

/** The Projects page: filter chips and a curved path with a project on one side and its date on the other. */
const ProjectsJourney = () => {
  const [filter, setFilter] = useState<Kind | "all">("all");
  const list = useRef<HTMLOListElement>(null);
  const [path, setPath] = useState<Path | null>(null);
  const shown = projects.filter((project) => filter === "all" || project.kind === filter);

  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const draw = () => setPath(measure(el));
    draw();
    const watcher = new ResizeObserver(draw);
    watcher.observe(el);
    return () => watcher.disconnect();
  }, [filter]);

  return (
    <section id="journey">
      <div className="wrap">
        <h1>My journey</h1>
        <p className="lede">Everything I have built, newest first.</p>
        <div className="pick" role="group" aria-label="Show projects">
          {[{ id: "all", label: "All" }, ...kinds].map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id as Kind | "all")}>{label}</button>
          ))}
        </div>
        <ol className="jn" ref={list}>
          {path && (
            <svg viewBox={`0 0 ${path.width} ${path.height}`} aria-hidden="true">
              <path className="curve" d={path.d} />
              {path.dots.map(([x, y]) => <circle key={y} className="dot" cx={x} cy={y} r={9} />)}
            </svg>
          )}
          {shown.map((project) => (
            <li key={project.name}>
              <article className="card">
                <ProjectPicture image={project.image} live={project.live} />
                <div className="txt">
                  <h2>{project.name} {project.live && <LiveBadge />}</h2>
                  <p>{project.summary}</p>
                  <p className="made">Built with {project.madeWith}</p>
                  <ProjectLinks {...project} />
                </div>
              </article>
              <p className="when">
                <time dateTime={project.date}>{monthAndYear(project.date)}</time>
                <span>{kindLabel(project.kind)}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProjectsJourney;
