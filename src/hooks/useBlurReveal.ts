import { useEffect } from "react";

export function useBlurReveal(routeKey = "/") {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(".blur-reveal, .media-reveal")
    );
    if (!nodes.length) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.02 }
    );

    const rafId = requestAnimationFrame(() => {
      const vh = window.innerHeight;
      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > 0) {
          node.classList.add("is-visible");
        } else {
          observer.observe(node);
        }
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [routeKey]);
}
