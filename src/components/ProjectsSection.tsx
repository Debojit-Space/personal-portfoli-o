import { Link } from "react-router-dom";
import { projects, type Project } from "@/content/projects";

const dayAndMonth = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });

const years = [...new Set(projects.map((project) => project.date.slice(0, 4)))];

const TimelineItem = ({ date, name, summary, madeWith, live, liveLabel = "Try it live", code, article, game, image }: Project) => {
  const picture = <img src={image.src} width={image.width} height={image.height} loading="lazy" alt="" />;

  return (
    <li>
      <p className="when"><time dateTime={date}>{dayAndMonth(date)}</time></p>
      <div className="what">
        <h3>{name} {live && <span className="live">Live</span>}</h3>
        <p>{summary}</p>
        <p className="made">Built with {madeWith}</p>
        <div className="links">
          {live && <a className="btn full" href={live} aria-label={`${liveLabel}: ${name}`}>{liveLabel}</a>}
          {code && <a href={code} aria-label={`View code: ${name}`}>View code</a>}
          {game && <Link to="/games">See it in Games</Link>}
          {article && <Link to={article}>How I built it</Link>}
        </div>
      </div>
      {live
        ? <a className="shot plain" href={live} tabIndex={-1} aria-hidden="true">{picture}</a>
        : <div className="shot">{picture}</div>}
    </li>
  );
};

const ProjectsSection = ({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) => (
  <section id="projects">
    <div className="wrap">
      <Heading>AI projects you can try</Heading>
      <div className="tl">
        {years.map((year) => (
          <div key={year}>
            <p className="year">{year}</p>
            <ol>
              {projects.filter((project) => project.date.startsWith(year)).map((project) => (
                <TimelineItem key={project.name} {...project} />
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
