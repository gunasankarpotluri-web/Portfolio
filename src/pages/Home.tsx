import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BlackHoleHeroSection } from "@/components/ui/blackhole-hero-section";

gsap.registerPlugin(ScrollTrigger);

// True on phones, so the black hole can use a cheaper, re-arranged layout.
function useNarrow(query = "(max-width: 767px)") {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const sync = () => setNarrow(m.matches);
    sync();
    m.addEventListener("change", sync);
    return () => m.removeEventListener("change", sync);
  }, [query]);
  return narrow;
}

// Words between asterisks are shown in italic serif and the accent colour.
const STATEMENT =
  "A Computer Science Engineering student at VIT Vellore with a drive to *learn*, a *collaborative* approach, and the *discipline* to see every task through.";

const SKILLS = ["Java", "Python", "C", "C++", "Rust", "MySQL", "HTML", "CSS", "JavaScript"];

const INDEX = [
  { to: "/about", n: "01", title: "About", note: "Education, skills and what drives me" },
  { to: "/projects", n: "02", title: "Projects", note: "What I have built and what is in progress" },
  { to: "/contact", n: "03", title: "Contact", note: "Internships, collaborations, enquiries" },
];

export default function Home() {
  const narrow = useNarrow();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // The statement lights up word by word, finishing while it is still on screen.
      gsap.fromTo(
        ".word",
        { opacity: 0.3 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".statement", start: "top 80%", end: "top 35%", scrub: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <section className="hero relative min-h-[92svh] w-full md:min-h-[720px]">
        {/* The hero keeps the component's own default quality: steps 300, resolution 0.7. */}
        <BlackHoleHeroSection
          focus={narrow ? [0.5, 0.76] : [0.72, 0.46]}
          scrim={narrow ? "top" : "left"}
          scrimStrength={0.9}
          distance={24}
          elevation={narrow ? -7 : -5.5}
          fov={narrow ? 58 : 42}
          glow={narrow ? 0.85 : 1}
          steps={narrow ? 200 : 300}
          resolution={narrow ? 0.6 : 0.7}

        >
          <div className="flex h-full min-h-[92svh] items-start px-6 pt-28 sm:px-10 md:min-h-[720px] md:items-center md:pt-0 lg:px-20">
            <div className="max-w-[36rem]">
              <h1 className="hero-title text-[2.5rem] font-light leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-[4rem]">
                <em>Engineering ideas into dependable software</em>
              </h1>
              <p className="hero-copy mt-6 max-w-md text-[0.95rem] leading-relaxed md:mt-7">
                Second-year Computer Science Engineering student at VIT Vellore. I build with Java,
                Python, C, C++ and Rust, and I bring ideas to the web with JavaScript.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
                <Link to="/projects" className="btn btn-solid">View projects</Link>
                <Link to="/contact" className="btn btn-ghost">Get in touch</Link>
              </div>
            </div>
          </div>
        </BlackHoleHeroSection>
      </section>

      <section className="band">
        <p className="statement">
          {STATEMENT.split(" ").map((w, i) => (
            <span className={w.includes("*") ? "word em" : "word"} key={i}>
              {w.replace(/\*/g, "")}{" "}
            </span>
          ))}
        </p>
      </section>

      {/* Slow ticker of skills; the doubled list makes the loop seamless */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...SKILLS, ...SKILLS].map((skill, i) => (
            <span key={i}>{skill}</span>
          ))}
        </div>
      </div>

      <nav className="index" aria-label="Sections">
        {INDEX.map((r) => (
          <Link key={r.to} to={r.to} className="index-row">
            <span className="idx">{r.n}</span>
            <span className="idx-title">{r.title}</span>
            <span className="idx-note">{r.note}</span>
            <span className="idx-arrow" aria-hidden="true">↗</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}