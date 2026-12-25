import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import { usePageMeta } from "@/hooks/use-page-meta";

const NotFound = () => {
  usePageMeta("Page not found | Debojit Banik", "This page doesn't exist.");
  return (
    <PageLayout>
      <div className="wrap page">
        <h1>This page doesn't exist</h1>
        <p className="intro">
          Go to the <Link to="/">homepage</Link> or see <Link to="/#writing">all articles</Link>.
        </p>
      </div>
    </PageLayout>
  );
};

export default NotFound;
