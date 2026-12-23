import { BsSubstack } from "react-icons/bs";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";

const channels = [
  { reason: "For finance and markets", label: "Follow me on X", href: "https://x.com/dkbanik", Icon: FaXTwitter },
  { reason: "For tech videos", label: "Follow me on YouTube", href: "https://www.youtube.com/@debojit0603", Icon: FaYoutube },
  { reason: "To know me a little better", label: "Follow me on Substack", href: "https://substack.com/@dkbanik", Icon: BsSubstack },
];

const FollowLinks = () => (
  <ul className="follow">
    {channels.map(({ reason, label, href, Icon }) => (
      <li key={href}>
        <p>{reason}</p>
        <a className="btn" href={href}><Icon aria-hidden="true" />{label}</a>
      </li>
    ))}
  </ul>
);

export default FollowLinks;
