import { Link } from "react-router-dom";
import { articlePath, type Article } from "@/content/articles";

const ArticleList = ({ items }: { items: Article[] }) => (
  <div id="list" aria-live="polite">
    {items.map((a) => (
      <Link className="plain" key={a.file} to={articlePath(a)}>
        <div>
          <strong>{a.title}</strong>
          <p>{a.summary}</p>
        </div>
        <span>{a.topic}</span>
        <span>{a.minutes} min read</span>
      </Link>
    ))}
  </div>
);

export default ArticleList;
