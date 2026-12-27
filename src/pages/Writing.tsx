import { useState } from "react";
import ArticleList from "@/components/ArticleList";
import PageLayout from "@/components/PageLayout";
import { articles, topics, type Topic } from "@/content/articles";
import { social } from "@/content/social";
import { usePageMeta } from "@/hooks/use-page-meta";

const Writing = () => {
  usePageMeta("Writing by Debojit Banik", "Everything Debojit Banik has written here about tech, spirituality and finance.");
  const [topic, setTopic] = useState<"All" | Topic>("All");
  return (
    <PageLayout>
      <div className="band"><div className="wrap"><h1>All my writing</h1></div></div>
      <div className="wrap page">
        <div className="pick" role="group" aria-label="Filter articles by topic">
          {(["All", ...topics] as const).map((t) => (
            <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>
          ))}
        </div>
        <ArticleList items={articles.filter((a) => topic === "All" || a.topic === topic)} />
        <p className="more">I also write on <a href={social.substack}>Substack</a>.</p>
      </div>
    </PageLayout>
  );
};

export default Writing;
