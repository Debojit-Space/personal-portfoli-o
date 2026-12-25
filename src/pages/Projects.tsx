import PageLayout from "@/components/PageLayout";
import ProjectsSection from "@/components/ProjectsSection";
import { usePageMeta } from "@/hooks/use-page-meta";

const Projects = () => {
  usePageMeta("Projects by Debojit Banik", "AI projects you can try: Taaza Khabar, a personal chatbot, Prompt Craft and Screener Query Assistant.");
  return <PageLayout><ProjectsSection heading="h1" /></PageLayout>;
};

export default Projects;
