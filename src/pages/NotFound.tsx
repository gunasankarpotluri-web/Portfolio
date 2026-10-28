import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BlackHoleHeroSection } from "@/components/ui/blackhole-hero-section";

// Same phone check and black hole settings as the home page, so the 404 matches it.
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

export default function NotFound() {
    const narrow = useNarrow();
    return (
        <section className="hero relative min-h-[100svh] w-full">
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
                <div className="flex h-full min-h-[100svh] items-start px-6 pt-28 sm:px-10 md:items-center md:pt-0 lg:px-20">
                    <div className="max-w-[36rem]">
                        <p className="nf-code" aria-hidden="true">404</p>
                        <h1 className="text-[2rem] font-light leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
                            This page slipped past the event horizon
                        </h1>
                        <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-white/70">
                            The link may be broken, or the page may have moved. Head back to a safer orbit and keep exploring.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link to="/" className="btn btn-solid">Back to home</Link>
                            <Link to="/projects" className="btn btn-ghost">View projects</Link>
                        </div>
                    </div>
                </div>
            </BlackHoleHeroSection>
        </section>
    );
}