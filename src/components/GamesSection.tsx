import { Link } from "react-router-dom";
import { games } from "@/content/games";
import GameList from "./GameList";

const GamesSection = () => (
  <section id="games">
    <div className="wrap">
      <h2>Games</h2>
      <GameList items={games.slice(0, 1)} heading="h3" />
      <p className="more"><Link to="/games">See all games</Link></p>
    </div>
  </section>
);

export default GamesSection;
