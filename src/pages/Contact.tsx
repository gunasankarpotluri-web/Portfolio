import { SiGmail } from "react-icons/si";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";

// Each box links out; only the username is shown.
const links = [
  { name: "Email", id: "gunasankarpotluri@gmail.com", href: "mailto:gunasankarpotluri@gmail.com", Icon: SiGmail },
  { name: "LinkedIn", id: "potlurigunasankar", href: "https://www.linkedin.com/in/potlurigunasankar", Icon: FaLinkedinIn },
  { name: "GitHub", id: "gunasankarpotluri-web", href: "https://github.com/gunasankarpotluri-web", Icon: FaGithub },
];

export default function Contact() {
  return (
    <div className="page">
      <p className="eyebrow"><span>03</span> Contact</p>
      <h1>Let's build something <em>worthwhile</em></h1>
      <p className="prose">Have a project, internship or idea in mind? I'd be glad to hear from you.</p>
      <div className="contact-grid">
        {links.map(({ name, id, href, Icon }) => (
          <a
            key={name}
            className="contact-box"
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={`${name}: ${id}`}
          >
            <span className="contact-icon"><Icon /></span>
            <span>
              <small>{name}</small>
              <strong>{id}</strong>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}