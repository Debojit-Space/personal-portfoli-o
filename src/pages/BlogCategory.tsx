import { useParams } from "react-router-dom";
import ArticleList from "@/components/ArticleList";
import PageLayout from "@/components/PageLayout";
import { articles } from "@/content/articles";
import { usePageMeta } from "@/hooks/use-page-meta";
import NotFound from "./NotFound";

const toTitle = (slug: string) => {
  const words = slug.replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const Category = ({ slug }: { slug: string }) => {
  const title = toTitle(slug);
  usePageMeta(`${title} by Debojit Banik`, `Articles on ${title.toLowerCase()} by Debojit Banik.`);
  return (
    <PageLayout>
      <div className="band"><div className="wrap"><h1>{title}</h1></div></div>
      <div className="wrap page">
        <ArticleList items={articles.filter((a) => a.category === slug)} />
      </div>
    </PageLayout>
  );
};

const BlogCategory = () => {
  const { slug = "" } = useParams();
  return articles.some((a) => a.category === slug) ? <Category slug={slug} /> : <NotFound />;
};

export default BlogCategory;
