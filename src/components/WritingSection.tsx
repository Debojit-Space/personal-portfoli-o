import { Link } from "react-router-dom";
import { newestPerTopic } from "@/content/articles";
import ArticleList from "./ArticleList";
import FollowLinks from "./FollowLinks";

const WritingSection = () => (
  <section id="writing">
    <div className="wrap">
      <h2>Writing</h2>
      <ArticleList items={newestPerTopic} />
      <p className="more"><Link to="/writings">Read more</Link></p>
      <FollowLinks />
    </div>
  </section>
);

export default WritingSection;
