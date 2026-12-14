import { useEffect, useRef } from "react";

// Fixed space backdrop behind every page: a dim gold-toned photo (optional) plus a slowly twinkling starfield.
// For stars only, delete the .backdrop-photo div below.
export default function Backdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    type Star = { x: number; y: number; r: number; speed: number; phase: number };
    let stars: Star[] = [];
    let w = 0, h = 0, frame = 0, raf = 0;
    let rgb = "244,238,226";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(60, Math.round((w * h) / 9000)); // more stars on bigger screens
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.3,
        speed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      frame++;
      // Re-read the star colour now and then, so it follows the light/dark theme.
      if (frame % 30 === 1) {
        rgb = getComputedStyle(document.documentElement).getPropertyValue("--star-rgb").trim() || rgb;
      }
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const twinkle = calm ? 0.5 : 0.5 + 0.5 * Math.sin(s.phase + frame * s.speed);
        ctx.fillStyle = `rgba(${rgb},${0.25 + 0.55 * twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!calm) raf = requestAnimationFrame(draw);
    };

    const onResize = () => {
      resize();
      if (calm) draw();
    };
    resize();
    draw();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">

      <canvas ref={canvas} />
    </div>
  );
}

// <div className="backdrop-photo" />