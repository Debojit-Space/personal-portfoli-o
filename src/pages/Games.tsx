import PageLayout from "@/components/PageLayout";
import GameList from "@/components/GameList";
import { games } from "@/content/games";
import { usePageMeta } from "@/hooks/use-page-meta";

const Games = () => {
  usePageMeta("Games by Debojit Banik", "Games by Debojit Banik that you can play in your browser: Taaza Khabar and Prompt Craft.");
  return (
    <PageLayout>
      <div className="wrap page">
        <h1>Games</h1>
        <p className="intro">Games I've made, free to play in your browser.</p>
        <GameList items={games} />
      </div>
    </PageLayout>
  );
};

export default Games;
