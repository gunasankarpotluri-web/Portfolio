import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// Opening screen: counts 0 to 100, then slides up to reveal the site.
export default function Loader() {
  const el = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const counter = { v: 0 };
    const tween = gsap.to(counter, {
      v: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => setN(Math.round(counter.v)),
      onComplete: () =>
        gsap.to(el.current, { yPercent: -100, duration: 0.8, ease: "power3.inOut", onComplete: () => setDone(true) }),
    });
    return () => {
      tween.kill();
    };
  }, []);

  if (done) return null;
  return (
    <div ref={el} className="loader" role="status" aria-label="Loading">
      <span>Potluri Guna Sankar</span>
      <strong>{n}%</strong>
    </div>
  );
}
