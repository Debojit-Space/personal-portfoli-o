import { useState } from "react";
import { kindLabel, kinds, projects, type Kind } from "@/content/projects";
import PostCarousel from "./PostCarousel";
import { LiveBadge, ProjectLinks, ProjectPicture } from "./ProjectParts";

/** The home page row: tabs for All, Games, Tools and AI above a sideways-scrolling row of project cards. */
const ProjectsSection = () => {
  const [tab, setTab] = useState<Kind | "all">("all");
  const shown = projects.filter((project) => tab === "all" || project.kind === tab);

  const tabs = (
    <div className="who">
      <div className="pick" role="group" aria-label="Show projects">
        {[{ id: "all", label: "All" }, ...kinds].map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id as Kind | "all")}>{label}</button>
        ))}
      </div>
    </div>
  );

  return (
    <section id="projects">
      <div className="wrap">
        <h2>Projects</h2>
        <PostCarousel key={tab} label="Projects" more="See all projects" moreHref="/projects" lead={tabs}>
          {shown.map((project) => (
            <li key={project.name}>
              <article className="pj">
                <ProjectPicture image={project.image} live={project.live} />
                <p className="kind">{kindLabel(project.kind)}</p>
                <h3>{project.name} {project.live && <LiveBadge />}</h3>
                <p>{project.summary}</p>
                <p className="made">Built with {project.madeWith}</p>
                <ProjectLinks {...project} />
              </article>
            </li>
          ))}
        </PostCarousel>
      </div>
    </section>
  );
};

export default ProjectsSection;
