import { useEffect } from "react";

// Replace with your real address if it differs (no trailing slash).
export const SITE_URL = "https://potlurigunasankar.vercel.app";

function setMeta(attr: "name" | "property", key: string, value: string) {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute("content", value);
}

// Sets the tab title, description, canonical link and social tags for the current page.
export function usePageMeta(title: string, description: string, path: string, noindex = false) {
    useEffect(() => {
        document.title = title;
        setMeta("name", "description", description);
        setMeta("property", "og:title", title);
        setMeta("property", "og:description", description);
        setMeta("property", "og:url", SITE_URL + path);
        setMeta("name", "twitter:title", title);
        setMeta("name", "twitter:description", description);
        setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");

        let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (noindex) {
            canonical?.remove(); // error pages should not point search engines anywhere
            return;
        }
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.rel = "canonical";
            document.head.appendChild(canonical);
        }
        canonical.href = SITE_URL + path;
    }, [title, description, path, noindex]);
}