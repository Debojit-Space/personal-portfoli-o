import parkTall from "@/assets/park-tall.webp";
import parkWide from "@/assets/park-wide.webp";
import SiteNav from "@/components/SiteNav";
import SocialLinks from "@/components/SocialLinks";
import ProjectsSection from "@/components/ProjectsSection";
import GamesSection from "@/components/GamesSection";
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
            <SocialLinks />
            <div className="row">
              <a className="btn full" href="#projects">See my projects</a>
              <a className="btn" href="#contact">Get in touch</a>
            </div>
          </div>
        </div>
        <picture className="photo">
          <source media="(max-width: 1000px)" srcSet={parkTall} width={1200} height={1478} />
          <img src={parkWide} width={1659} height={1012} alt="Debojit standing under a tree in a park, hands on hips, in black and white" />
        </picture>
      </header>
      <main>
        <ProjectsSection />
        <GamesSection />
        <ExperienceSection />
        <WritingSection />
        <ContactSection />
      </main>
      <footer className="foot"><div className="wrap">Debojit Banik</div></footer>
    </div>
  );
};

export default Index;
