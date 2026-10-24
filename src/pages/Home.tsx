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

const STATEMENT =
  "I'm a Computer Science Engineering student at VIT Vellore with a drive to learn, a collaborative approach, and the discipline to see every task through to completion.";

export default function Home() {
  const narrow = useNarrow();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // The About statement lights up word by word as you scroll.
      gsap.fromTo(
        ".word",
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".statement", start: "top 75%", end: "bottom 45%", scrub: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <section className="hero relative min-h-[92svh] w-full md:min-h-[720px]">
        {/* steps and resolution control black hole quality: lower them if the page ever lags */}
        <BlackHoleHeroSection
          focus={narrow ? [0.5, 0.76] : [0.72, 0.46]}
          scrim={narrow ? "top" : "left"}
          scrimStrength={0.9}
          distance={24}
          elevation={narrow ? -7 : -5.5}
          fov={narrow ? 58 : 42}
          glow={narrow ? 0.85 : 1}
          steps={narrow ? 120 : 170}
          resolution={narrow ? 0.45 : 0.5}
        >
          <div className="flex h-full min-h-[92svh] items-start px-6 pt-28 sm:px-10 md:min-h-[720px] md:items-center md:pt-0 lg:px-20">
            <div className="max-w-[36rem]">
              <h1 className="text-[2.5rem] font-light leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4rem]">
                Engineering ideas into dependable software
              </h1>
              <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-white/70 md:mt-7">
                Second-year Computer Science Engineering student at VIT Vellore. I build with Java,
                Python, C and C++, and I'm expanding into web development with JavaScript.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
                <Link to="/projects" className="btn btn-solid">View projects</Link>
                <Link to="/contact" className="btn btn-ghost">Get in touch</Link>
              </div>
            </div>
          </div>
        </BlackHoleHeroSection>
      </section>

      <section className="chapter">
        <p className="statement">
          {STATEMENT.split(" ").map((w, i) => (
            <span className="word" key={i}>{w} </span>
          ))}
        </p>
        <Link className="btn btn-accent" to="/about">More about me</Link>
      </section>

      <section className="chapter">
        <div className="card">
          <p className="muted">Featured project</p>
          <h2>BrThDiag</h2>
          <p>An AI-based thermal image analysis system for breast cancer diagnosis, developed as a team project.</p>
          <Link className="btn btn-accent" to="/projects">View projects</Link>
        </div>
      </section>

      <section className="chapter">
        <p className="statement">Open to internships, collaborations and project enquiries.</p>
        <Link className="btn btn-accent" to="/contact">Contact me</Link>
      </section>
    </div>
  );
}