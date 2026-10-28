import { lazy, Suspense, type ReactNode } from "react";
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";

const Globe = lazy(() => import("../components/Globe"));

type Skill = { name: string; icon: ReactNode; note?: string };

// C and C++ have no icon in this icon pack, so their tiles show the letters themselves.
const languages: Skill[] = [
  { name: "Java", icon: <FaJava /> },
  { name: "Python", icon: <FaPython /> },
  { name: "C", icon: "C" },
  { name: "C++", icon: "C++" },
];
const web: Skill[] = [
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs />, note: "Learning" },
];

function SkillGroup({ label, items }: { label: string; items: Skill[] }) {
  return (
    <>
      <h3 className="skills-label">{label}</h3>
      <ul className="skills">
        {items.map((s) => (
          <li className="skill" key={s.name}>
            <span className="skill-icon" aria-hidden="true">{s.icon}</span>
            <span>{s.name}</span>
            {s.note && <small>{s.note}</small>}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function About() {
  return (
    <div className="page">
      <h1>Curious by nature. Dependable by habit.</h1>
      <div className="prose">
        <p>
          I'm Potluri Guna Sankar, a second-year Computer Science Engineering student at the Vellore
          Institute of Technology (VIT), Vellore. I'm from Visakhapatnam and completed my schooling at
          Narayana Educational Institutions before joining VIT.
        </p>
        <p>
          I work comfortably in Java, Python, C and C++, build interfaces with HTML and CSS, and am
          currently adding JavaScript to that toolkit. My current focus is BrThDiag, an AI-based thermal
          image analysis system for breast cancer diagnosis, where my coding skills go toward a problem
          that genuinely matters.
        </p>
        <p>
          People are one of my strongest suits. I communicate clearly, coordinate teams and tasks well,
          and can make a persuasive case when it counts. I'm energetic and loyal, and once I take
          something on, I see it through to the end.
        </p>
        <p>
          Away from the screen, I'm drawn to aerospace engineering and Formula 1. I enjoy books, music,
          games, long drives and time in nature, and I like learning what I don't yet know.
        </p>
      </div>

      <h2>Education</h2>
      <div className="grid">
        <div className="card edu">
          <img src="/logos/vit.png" alt="VIT logo" />
          <div>
            <h3>Vellore Institute of Technology</h3>
            <p>Computer Science Engineering, class of 2029</p>
          </div>
        </div>
        <div className="card edu">
          <img src="/logos/narayana.png" alt="Narayana Educational Institutions logo" />
          <div>
            <h3>Narayana Educational Institutions</h3>
            <p>High school</p>
          </div>
        </div>
      </div>

      <h2>Skills</h2>
      <SkillGroup label="Languages" items={languages} />
      <SkillGroup label="Web" items={web} />

      <div className="center">
        <h2>Where I'm from</h2>
        <Suspense fallback={<div className="globe skeleton" />}>
          <Globe />
        </Suspense>
        <p className="muted">Visakhapatnam, India. Click the pin to open it in Google Maps.</p>
      </div>
    </div>
  );
}