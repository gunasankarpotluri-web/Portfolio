import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const NAME = "Potluri Guna Sankar";

// Opening sequence: the name rises letter by letter while a line fills, then two curtains part.
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      gsap
        .timeline({ onComplete: () => setDone(true) })
        .from(".ld-letter", { yPercent: 115, duration: 0.8, stagger: 0.04, ease: "power3.out" }, 0)
        .to(counter, { v: 100, duration: 1.3, ease: "power2.inOut", onUpdate: () => setCount(Math.round(counter.v)) }, 0)
        .to(".ld-bar", { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, 0)
        .to(".ld-content", { opacity: 0, y: -16, duration: 0.35, ease: "power2.in" }, 1.5)
        .to(".ld-top", { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, 1.75)
        .to(".ld-bottom", { yPercent: 100, duration: 0.85, ease: "power4.inOut" }, 1.75);
    }, root);
    return () => ctx.revert();
  }, []);

  if (done) return null;
  return (
    <div ref={root} className="loader" role="status" aria-label="Loading">
      <div className="ld-panel ld-top" />
      <div className="ld-panel ld-bottom" />
      <div className="ld-content">
        <p className="ld-name" aria-hidden="true">
          {NAME.split("").map((ch, i) => (
            <span className="ld-letter" key={i}>{ch === " " ? "\u00A0" : ch}</span>
          ))}
        </p>
        <div className="ld-bar" />
        <p className="ld-count">{count}%</p>
      </div>
    </div>
  );
}