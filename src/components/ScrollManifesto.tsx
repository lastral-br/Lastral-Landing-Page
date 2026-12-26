import { useEffect, useRef } from "react";
import { MANIFESTO_SEGMENTS } from "../data/lastralData";

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function readProgress(top: number, bottom: number, viewportHeight: number) {
  const start = viewportHeight * 0.86;
  const end = viewportHeight * 0.28;
  const span = Math.max(1, start - end + (bottom - top) * 0.35);
  return clamp01((start - top) / span);
}

function wordOpacity(progress: number, index: number, total: number) {
  const start = (index / Math.max(1, total)) * 0.82;
  const width = 0.22;
  const local = clamp01((progress - start) / width);
  return 0.16 + 0.84 * local;
}

export function ScrollManifesto() {
  const paragraphRef = useRef<HTMLParagraphElement | null>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const p = paragraphRef.current;
    if (!p) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = MANIFESTO_SEGMENTS.length;

    if (prefersReduced) {
      wordsRef.current.forEach((el) => {
        if (el) el.style.opacity = "1";
      });
      return;
    }

    let current = 0;
    let target = 0;
    let rafId = 0;
    let lastTime = 0;

    const paint = (val: number) => {
      for (let i = 0; i < total; i++) {
        const el = wordsRef.current[i];
        if (el) {
          el.style.opacity = wordOpacity(val, i, total).toFixed(3);
        }
      }
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;
      const factor = 1 - Math.exp(-dt * 9);
      current += (target - current) * factor;
      if (Math.abs(target - current) < 0.001) {
        current = target;
        paint(current);
        rafId = 0;
        lastTime = 0;
        return;
      }
      paint(current);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const rect = p.getBoundingClientRect();
      target = readProgress(rect.top, rect.bottom, window.innerHeight);
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    onScroll();
    paint(current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="manifesto-section" aria-label="Posicionamento lastral">
      <div className="container manifesto-inner">
        <p className="eyebrow blur-reveal">Por que lastral</p>
        <p
          ref={paragraphRef}
          className="manifesto-text"
          aria-label={MANIFESTO_SEGMENTS.map((s) => s.text).join(" ")}
        >
          {MANIFESTO_SEGMENTS.map((seg, i) => (
            <span
              key={i}
              ref={(el) => {
                wordsRef.current[i] = el;
              }}
              aria-hidden="true"
              className={`manifesto-word ${seg.accent ? "is-accent" : ""}`}
            >
              {seg.text}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
