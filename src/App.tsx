import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Loader from "./components/Loader";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Clock from "./components/Clock";
import { usePageMeta } from "./usePageMeta";
import "./portfolio.css";
import PageTransition from "./components/PageTransition";
import Backdrop from "./components/Backdrop";
import ErrorBoundary from "./components/ErrorBoundary";

// Pages and the game load only when needed, so the first visit stays light.
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Game = lazy(() => import("./components/Game"));

gsap.registerPlugin(ScrollTrigger);

type Meta = { title: string; description: string };
const META: Record<string, Meta> = {
  "/": {
    title: "Potluri Guna Sankar",
    description: "Portfolio of Potluri Guna Sankar, a Computer Science Engineering student at VIT Vellore. Explore my projects, skills and how to get in touch.",
  },
  "/about": {
    title: "About | Potluri Guna Sankar",
    description: "About Potluri Guna Sankar: education at VIT Vellore, skills in Java, Python, C, C++, Rust, MySQL and web development, and interests in aerospace and Formula 1.",
  },
  "/projects": {
    title: "Projects | Potluri Guna Sankar",
    description: "Projects by Potluri Guna Sankar, including BrThDiag, an AI-based thermal image analysis system for breast cancer diagnosis.",
  },
  "/contact": {
    title: "Contact | Potluri Guna Sankar",
    description: "Contact Potluri Guna Sankar for internships, collaborations and project enquiries by email, LinkedIn or GitHub.",
  },
};

// Gives every page its own title and description; unknown addresses are marked noindex.
function RouteMeta() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const meta: Meta | undefined = META[path];
  usePageMeta(
    meta?.title ?? "Page not found | Potluri Guna Sankar",
    meta?.description ?? "This page could not be found.",
    path,
    !meta
  );
  return null;
}

// Skeleton shown while a page's code loads.
function PageSkeleton() {
  return (
    <div className="page" aria-busy="true" aria-label="Loading">
      <div className="skeleton sk-title" />
      <div className="skeleton sk-line" />
      <div className="skeleton sk-line short" />
    </div>
  );
}

// Smooth scrolling (Lenis) wired into GSAP so scroll animations stay in sync.
function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Visitors who ask for reduced motion keep normal scrolling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  // Every page change starts at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);
  return null;
}

// Routes live here so the error screen resets when you change page.
function Pages() {
  const { pathname } = useLocation();
  return (
    <ErrorBoundary resetKey={pathname}>
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default function App() {
  const [playing, setPlaying] = useState(false);

  // Pressing G anywhere on the site starts the hidden game.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "g" && !e.metaKey && !e.ctrlKey && !e.altKey) setPlaying(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <BrowserRouter>
      <a className="skip" href="#main">Skip to content</a>
      <Loader />
      <Backdrop />
      <ScrollManager />
      <RouteMeta />
      <PageTransition />
      <Header />
      <main id="main"><Pages /></main>
      <Footer onPlay={() => setPlaying(true)} />
      <Clock />
      {playing && (
        <Suspense fallback={null}>
          <Game onClose={() => setPlaying(false)} />
        </Suspense>
      )}
    </BrowserRouter>
  );
}