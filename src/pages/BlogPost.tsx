import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import PageLayout from "@/components/PageLayout";
import { articles, formatDate, type Article } from "@/content/articles";
import { usePageMeta } from "@/hooks/use-page-meta";
import NotFound from "./NotFound";

const files = import.meta.glob<string>("/src/content/**/*.md", { query: "?raw", import: "default" });

const CodeBlock = ({ children }: { children?: ReactNode }) => {
  const ref = useRef<HTMLPreElement>(null);
  const [label, setLabel] = useState("Copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText ?? "");
      setLabel("Copied");
    } catch {
      setLabel("Couldn't copy");
    }
    setTimeout(() => setLabel("Copy"), 2000);
  };
  return (
    <div className="code">
      <button type="button" onClick={copy}>{label}</button>
      <pre ref={ref} tabIndex={0}>{children}</pre>
    </div>
  );
};

const Post = ({ article }: { article: Article }) => {
  const [body, setBody] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  usePageMeta(`${article.title} | Debojit Banik`, article.summary);

  useEffect(() => {
    let cancelled = false;
    setBody(null);
    setFailed(false);
    const load = files[`/src/content/${article.category}/${article.file}.md`];
    (load ? load() : Promise.reject(new Error("missing file")))
      // The page header already shows the title, so drop the first heading.
      .then((raw) => !cancelled && setBody(raw.replace(/^\s*#\s+.*\n/, "")))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [article]);

  return (
    <PageLayout>
      <article>
        <div className="band">
          <div className="wrap">
            <p className="topic">{article.topic}</p>
            <h1>{article.title}</h1>
            <p className="meta">{formatDate(article.date)}, {article.minutes} min read</p>
          </div>
        </div>
        <div className="wrap page">
          {failed ? (
            <p className="intro">This article didn't load. Refresh the page to try again.</p>
          ) : (
            <div className="md">
              {body !== null && (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => <h2>{children}</h2>,
                    pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
                    table: ({ children }) => <div className="tbl"><table>{children}</table></div>,
                  }}
                >
                  {body}
                </ReactMarkdown>
              )}
            </div>
          )}
          <p className="more"><Link className="btn full" to="/#writing">See all articles</Link></p>
        </div>
      </article>
    </PageLayout>
  );
};

const BlogPost = () => {
  const { slug = "", post = "" } = useParams();
  const article = articles.find((a) => a.category === slug && a.file === post);
  return article ? <Post article={article} /> : <NotFound />;
};

export default BlogPost;
