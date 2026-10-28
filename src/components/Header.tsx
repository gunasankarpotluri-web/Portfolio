import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaLightbulb, FaRegLightbulb, FaMoon, FaSun, FaBars, FaTimes } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const links: [string, string][] = [
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/contact", "Contact"],
];

export default function Header() {
  const header = useRef<HTMLElement>(null);
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false); // phone menu open or closed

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

  // While the phone menu is open, Escape or a tap outside closes it.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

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
      {/* Menu button: only visible on phones */}
      <button
        className="menu-btn pill"
        onClick={() => setMenu((m) => !m)}
        aria-expanded={menu}
        aria-controls="site-nav"
        aria-label={menu ? "Close menu" : "Open menu"}
      >
        {menu ? <FaTimes /> : <FaBars />}
      </button>
      <nav id="site-nav" className={`pill${menu ? " open" : ""}`} aria-label="Main">
        {links.map(([to, label], i) => (
          <NavLink key={to} to={to} onClick={() => setMenu(false)}>
            <span className="nav-num">0{i + 1}</span>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}