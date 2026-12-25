import type { Game } from "@/content/games";

const GameList = ({ items, heading: Heading = "h2" }: { items: Game[]; heading?: "h2" | "h3" }) => (
  <>
    {items.map(({ name, about, play, image }) => (
      <article className="game" key={name}>
        <a href={play} tabIndex={-1} aria-hidden="true">
          <img src={image.src} width={image.width} height={image.height} loading="lazy" alt="" />
        </a>
        <div>
          <Heading className="name">{name}</Heading>
          {about.map((text) => <p key={text}>{text}</p>)}
          <a className="btn full" href={play}>Play {name}</a>
          <p className="made">Free to play in your browser</p>
        </div>
      </article>
    ))}
  </>
);

export default GameList;
