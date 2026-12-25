import { Link } from "react-router-dom";
import { ArrowLeft, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import taazaKhabar from "@/assets/taaza-khabar.jpg";
import promptCraft from "@/assets/promptcraft.jpg";

interface Game {
  title: string;
  description: string;
  // Full address: each game is deployed on its own, outside this app's router.
  url: string;
  image: string;
  imageAlt: string;
}

// Newest first.
const games: Game[] = [
  {
    title: "Taaza Khabar",
    description:
      "Deliver the morning papers around an Indian village at sunrise. Walk, cycle or ride a scooty, and throw a paper to each doorstep. It plays on a computer or a phone.",
    url: "https://debojitbanik.com/games/taaza-khabar/",
    image: taazaKhabar,
    imageAlt: "A boy in a red cap cycling past a thatched village house at sunrise",
  },
  {
    title: "Prompt Craft",
    description:
      "A 20-question game that teaches prompting: make the AI say the target answer without using the word yourself.",
    url: "https://promptcraft-1th.pages.dev/",
    image: promptCraft,
    imageAlt: "The Prompt Craft game screen",
  },
];

const Games = () => (
  <div className="min-h-screen bg-gradient-to-br from-background via-background/90 to-background/80">
    <Navigation />
    <main className="container mx-auto px-6 py-8 pt-24">
      <div className="mb-8">
        <Button
          asChild
          variant="ghost"
          className="mb-4 hover:bg-accent/15 backdrop-blur-sm border border-white/15"
        >
          <Link to="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Portfolio
          </Link>
        </Button>

        <h1 className="text-4xl font-bold text-foreground mb-4">My Games</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Games I have made, free to play in your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {games.map((game) => (
          <a
            key={game.title}
            href={game.url}
            className="group flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-lg transition-shadow duration-300 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <img
              src={game.image}
              alt={game.imageAlt}
              width={1200}
              height={750}
              className="aspect-[8/5] w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-2xl font-semibold mb-2">{game.title}</h2>
              <p className="text-muted-foreground mb-6">{game.description}</p>
              <span className="mt-auto inline-flex items-center self-start rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors group-hover:bg-primary/90">
                <Play className="w-4 h-4 mr-2" />
                Play
              </span>
            </div>
          </a>
        ))}
      </div>
    </main>
  </div>
);

export default Games;
