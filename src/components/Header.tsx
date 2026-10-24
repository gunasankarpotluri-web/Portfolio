import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaLightbulb, FaRegLightbulb, FaMoon, FaSun } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Header() {
  const header = useRef<HTMLElement>(null);
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Light/dark mode: the CSS reads the data-theme attribute on <html>.
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // The name collapses to the G, and the theme label collapses to its icon.
      gsap.to(".logo-part, .theme-label", {
        maxWidth: 0,
        opacity: 0,
        ease: "none",
        scrollTrigger: { start: 0, end: 240, scrub: true },
      });
      // After 120px of scrolling the bulb turns into a sun or moon.
      ScrollTrigger.create({ start: 120, end: "max", onToggle: (self) => setScrolled(self.isActive) });
    }, header);
    return () => ctx.revert();
  }, []);

  const icon = scrolled ? (light ? <FaMoon /> : <FaSun />) : light ? <FaLightbulb /> : <FaRegLightbulb />;

  return (
    <header ref={header} className="header">
      <Link to="/" className="logo pill" aria-label="Potluri Guna Sankar, home">
        <span className="logo-part">Potluri </span>
        <span>G</span>
        <span className="logo-part">una Sankar</span>
      </Link>
      <button
        className="theme pill"
        onClick={() => setLight((l) => !l)}
        aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      >
        {icon}
        <span className="theme-label">{light ? " Dark" : " Light"}</span>
      </button>
      <nav className="pill" aria-label="Main">
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}