import taazaKhabar from "@/assets/taaza-khabar-ride.jpg";
import promptcraft from "@/assets/promptcraft.jpg";

export type Game = {
  name: string;
  /** One entry per paragraph. */
  about: string[];
  /** Full address, because each game is deployed on its own, outside this app's router. */
  play: string;
  image: { src: string; width: number; height: number };
};

/** Newest first. The homepage shows only the first one. */
export const games: Game[] = [
  {
    name: "Taaza Khabar",
    about: [
      "It’s early morning and the papers are on your cycle. Take any lane you like, point at a doorstep and throw. There’s no timer, so stop for the cows.",
      "Pick from five riders and five places, or take on the mission: ten papers to ten spots around the village.",
    ],
    play: "https://debojitbanik.com/games/taaza-khabar/",
    image: { src: taazaKhabar, width: 1536, height: 960 },
  },
  {
    name: "Prompt Craft",
    about: [
      "A 20-question game that teaches prompting: make the AI say the target answer without using the word yourself.",
    ],
    play: "https://promptcraft-1th.pages.dev/",
    image: { src: promptcraft, width: 1200, height: 750 },
  },
];
