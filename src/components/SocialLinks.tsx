import { BsSubstack } from "react-icons/bs";
import { FaEnvelope, FaInstagram, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { email, social } from "@/content/social";

const links = [
  { name: "X", href: social.x, Icon: FaXTwitter },
  { name: "LinkedIn", href: social.linkedin, Icon: FaLinkedin },
  { name: "YouTube", href: social.youtube, Icon: FaYoutube },
  { name: "Substack", href: social.substack, Icon: BsSubstack },
  { name: "Instagram", href: social.instagram, Icon: FaInstagram },
  { name: "Email", href: `mailto:${email}`, Icon: FaEnvelope },
];

const SocialLinks = () => (
  <ul className="social" aria-label="My channels and email">
    {links.map(({ name, href, Icon }) => (
      <li key={name}>
        <a className="plain" href={href} aria-label={name} title={name}><Icon aria-hidden="true" /></a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
