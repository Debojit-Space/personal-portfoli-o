import type { ReactNode } from "react";
import SiteNav from "./SiteNav";

/** Shared frame for every page except the homepage. */
const PageLayout = ({ children }: { children: ReactNode }) => (
  <div className="site">
    <header className="bar"><div className="wrap"><SiteNav /></div></header>
    <main>{children}</main>
    <footer className="foot"><div className="wrap">Debojit Banik</div></footer>
  </div>
);

export default PageLayout;
