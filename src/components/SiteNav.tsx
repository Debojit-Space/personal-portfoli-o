import { Link } from "react-router-dom";

const SiteNav = () => (
  <div className="top">
    <Link className="plain" to="/">Debojit Banik</Link>
    <nav aria-label="Main">
      <Link className="plain" to="/#projects">Projects</Link>
      <Link className="plain" to="/#games">Games</Link>
      <Link className="plain" to="/#experience">Experience</Link>
      <Link className="plain" to="/#writing">Writing</Link>
      <Link className="plain" to="/#contact">Contact</Link>
    </nav>
  </div>
);

export default SiteNav;
