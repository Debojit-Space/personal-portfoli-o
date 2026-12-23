import { useState } from "react";

const email = "debojitkangsabanik@gmail.com";

const ways = [
  ["Book a meeting", "Google Calendar", "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ3X46_VYOB0HWWJJiY2GhihgN7LizUg1K_3VIqK6-iq6tfdnek2moyOYnGbqhRCvnDBBkDAn6SC"],
  ["Message me", "WhatsApp", "https://wa.me/918011129328?text=Hi%20Debojit,%20I%20found%20you%20from%20your%20website!"],
  ["LinkedIn", "dkbanik", "https://www.linkedin.com/in/dkbanik/"],
  ["GitHub", "Debojit-Space", "https://github.com/Debojit-Space"],
  ["X", "dkbanik", "https://x.com/dkbanik"],
  ["Instagram", "dkbanik", "https://instagram.com/dkbanik"],
];

const ContactSection = () => {
  const [label, setLabel] = useState("Copy email address");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Email address copied");
    } catch {
      setLabel("Select the address above to copy it");
    }
    setTimeout(() => setLabel("Copy email address"), 2500);
  };

  return (
    <section id="contact">
      <div className="wrap">
        <div>
          <h2>Get in touch</h2>
          <p>Write to me about a role, a project, or a company you think I should look at.</p>
          <a className="mail" href={`mailto:${email}`}>{email}</a>
          <button className="btn" type="button" onClick={copy}>{label}</button>
        </div>
        <ul className="ways">
          {ways.map(([name, detail, href]) => (
            <li key={name}><a className="plain" href={href}>{name}<span>{detail}</span></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ContactSection;
