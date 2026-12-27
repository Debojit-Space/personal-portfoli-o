import PageLayout from "@/components/PageLayout";
import ProjectsJourney from "@/components/ProjectsJourney";
import { usePageMeta } from "@/hooks/use-page-meta";

const Projects = () => {
  usePageMeta("My journey, projects by Debojit Banik", "Games, tools and AI projects you can try: Taaza Khabar, Prompt Craft, Trader DNA, a personal chatbot and Screener Query Assistant.");
  return <PageLayout><ProjectsJourney /></PageLayout>;
};

export default Projects;
