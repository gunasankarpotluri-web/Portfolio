import { useEffect, useRef } from "react";
import gsap from "gsap";

// A light ring that follows the mouse and grows over links and buttons.
// Your normal pointer stays visible, so movement never feels delayed.
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return; // not on touch screens
    const el = ring.current!;
    gsap.set(el, { x: -100, y: -100 });
    const x = gsap.quickTo(el, "x", { duration: 0.12, ease: "power2.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.12, ease: "power2.out" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
    };
    const over = (e: PointerEvent) => {
      el.classList.toggle("big", !!(e.target as Element).closest("a, button"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, []);

  return <div ref={ring} className="cursor" aria-hidden="true" />;
}