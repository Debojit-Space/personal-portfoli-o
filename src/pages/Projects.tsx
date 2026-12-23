import PageLayout from "@/components/PageLayout";
import ProjectsSection from "@/components/ProjectsSection";
import { usePageMeta } from "@/hooks/use-page-meta";

const Projects = () => {
  usePageMeta("Projects by Debojit Banik", "Three AI projects you can try: Screener Query Assistant, Prompt Craft and a personal chatbot.");
  return <PageLayout><ProjectsSection heading="h1" /></PageLayout>;
};

export default Projects;
