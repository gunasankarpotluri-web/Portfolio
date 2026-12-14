import { lazy, Suspense, type ReactNode } from "react";
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";
import { SiRust, SiMysql } from "react-icons/si";

const Globe = lazy(() => import("../components/Globe"));

type Skill = { name: string; icon?: ReactNode };

const languages: Skill[] = [
  { name: "Java", icon: <FaJava /> },
  { name: "Python", icon: <FaPython /> },
  { name: "C" },
  { name: "C++" },
  { name: "Rust", icon: <SiRust /> },
  { name: "MySQL", icon: <SiMysql /> },
];
const web: Skill[] = [
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs /> },
];

function Chips({ items }: { items: Skill[] }) {
  return (
    <ul className="chips">
      {items.map((s) => (
        <li className="chip" key={s.name}>
          {s.icon}
          {s.name}
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  return (
    <div className="page">
      <p className="eyebrow"><span>01</span> About</p>
      <h1>Curious by nature. <em>Dependable</em> by habit.</h1>
      <div className="prose">
        <p>
          I'm Potluri Guna Sankar, a second-year Computer Science Engineering student at the Vellore
          Institute of Technology (VIT), Vellore. I'm from Visakhapatnam and completed my schooling at
          Narayana Educational Institutions before joining VIT.
        </p>
        <p>
          I work comfortably in Java, Python, C, C++ and Rust, query data with MySQL, and build
          interfaces with HTML, CSS and JavaScript. My current focus is BrThDiag, an AI-based thermal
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
      <ul className="rows">
        <li className="row">
          <img src="/logos/vit.png" alt="VIT logo" />
          <div>
            <strong>Vellore Institute of Technology</strong>
            <small>Computer Science Engineering</small>
          </div>
          <time>Class of 2029</time>
        </li>
        <li className="row">
          <img src="/logos/narayana.png" alt="Narayana Educational Institutions logo" />
          <div>
            <strong>Narayana Educational Institutions</strong>
            <small>High school</small>
          </div>
          <time />
        </li>
      </ul>

      <h2>Skills</h2>
      <Chips items={languages} />
      <Chips items={web} />

      <div className="center">
        <h2>Where I'm from</h2>
        <Suspense fallback={<div className="globe skeleton" />}>
          <Globe />
        </Suspense>
        <p className="muted">Visakhapatnam, India.</p>
      </div>
    </div>
  );
}