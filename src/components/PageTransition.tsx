import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";

// A panel that covers the screen the moment the page changes, then wipes upward to reveal it.
export default function PageTransition() {
    const panel = useRef<HTMLDivElement>(null);
    const { pathname } = useLocation();
    const previous = useRef(pathname);

    useLayoutEffect(() => {
        if (previous.current === pathname) return; // no wipe on the first visit
        previous.current = pathname;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const tween = gsap.fromTo(
            panel.current,
            { yPercent: 0, autoAlpha: 1 },
            {
                yPercent: -100,
                duration: 0.7,
                delay: 0.05,
                ease: "power3.inOut",
                // Hide the panel completely afterwards so no edge of it can show at the top of the screen.
                onComplete: () => {
                    gsap.set(panel.current, { autoAlpha: 0 });
                },
            }
        );
        return () => {
            tween.kill();
        };
    }, [pathname]);

    return <div ref={panel} className="wipe" aria-hidden="true" />;
}