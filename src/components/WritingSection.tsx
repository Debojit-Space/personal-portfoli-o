import { useState } from "react";
import { articles, type Topic } from "@/content/articles";
import ArticleList from "./ArticleList";
import FollowLinks from "./FollowLinks";

const topics: ("All" | Topic)[] = ["All", "Finance", "Tech", "Spirituality"];

const WritingSection = () => {
  const [topic, setTopic] = useState<"All" | Topic>("All");
  return (
    <section id="writing">
      <div className="wrap">
        <div className="head">
          <h2>Writing</h2>
          <div className="pick" role="group" aria-label="Filter articles by topic">
            {topics.map((t) => (
              <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>
            ))}
          </div>
        </div>
        <ArticleList items={articles.filter((a) => topic === "All" || a.topic === topic)} />
        <FollowLinks />
      </div>
    </section>
  );
};

export default WritingSection;
