import sea from "@/assets/sea.jpg";
import SiteNav from "@/components/SiteNav";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import WritingSection from "@/components/WritingSection";
import ContactSection from "@/components/ContactSection";
import { usePageMeta } from "@/hooks/use-page-meta";

const Index = () => {
  usePageMeta(
    "Debojit Banik, software engineer",
    "Debojit Banik is a software engineer with 9+ years in backend systems, now building AI tools. Projects, experience and writing."
  );

  return (
    <div className="site">
      <header className="hero">
        <div className="wrap">
          <SiteNav />
          <div className="say">
            <h1>I build backend systems, and AI tools people can talk to.</h1>
            <p>
              I'm Debojit, a software engineer with 9+ years in backend and distributed systems. I also write about
              Indian companies and clear thinking.
            </p>
            <div className="row">
              <a className="btn full" href="#projects">See my projects</a>
              <a className="btn" href="#contact">Get in touch</a>
            </div>
          </div>
        </div>
        <img src={sea} width={1120} height={832} alt="A person meditating on a cliff above a calm sea, in black and white" />
      </header>
      <main>
        <ProjectsSection />
        <ExperienceSection />
        <WritingSection />
        <ContactSection />
      </main>
      <footer className="foot"><div className="wrap">Debojit Banik</div></footer>
    </div>
  );
};

export default Index;
