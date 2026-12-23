import sea from "@/assets/sea.jpg";
import debojit from "@/assets/debojit.webp";
import SiteNav from "@/components/SiteNav";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import WritingSection from "@/components/WritingSection";
import ContactSection from "@/components/ContactSection";
import { usePageMeta } from "@/hooks/use-page-meta";

const Index = () => {
  usePageMeta(
    "Debojit Banik, software engineer",
    "Debojit Banik turns ideas into apps and games with AI, digs into Indian companies, and writes about money and the mind."
  );

  return (
    <div className="site">
      <header className="hero">
        <div className="wrap">
          <SiteNav />
          <div className="say">
            <h1>Long on AI, India and inner peace.</h1>
            <p>
              I'm Debojit: tinkerer of AI, student of markets, seeker within. I turn ideas into apps and games, dig into
              Indian companies, and share what I'm learning about money and the mind.
            </p>
            <div className="row">
              <a className="btn full" href="#projects">See my projects</a>
              <a className="btn" href="#contact">Get in touch</a>
            </div>
          </div>
        </div>
        <div className="me">
          <img src={debojit} width={760} height={883} alt="Debojit in a white cap and sunglasses, smiling" />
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
