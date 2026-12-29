import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "../data/lastralData";

interface MagneticCtaProps {
  eyebrow?: string;
  titlePrefix?: string;
  titleAccent?: string;
  titleSuffix?: string;
  sub?: string;
  buttonLabel?: string;
  href?: string;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

export function MagneticCta({
  eyebrow = "Próximo passo",
  titlePrefix = "Veja ",
  titleAccent = "seu briefing",
  titleSuffix = " virar produto no ar.",
  sub = "Traga o cenário real do seu negócio para uma conversa rápida e receba um plano claro de primeira entrega com prazo e escopo fechados.",
  buttonLabel = "Chamar no WhatsApp",
  href = WHATSAPP_URL,
}: MagneticCtaProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      card.style.setProperty("--orb-x", "32%");
      card.style.setProperty("--orb-y", "35%");
      return;
    }

    let curX = 0.3;
    let curY = 0.35;
    let tgtX = 0.3;
    let tgtY = 0.35;
    let rafId = 0;
    let last = 0;

    const paint = () => {
      card.style.setProperty("--orb-x", `${(curX * 100).toFixed(2)}%`);
      card.style.setProperty("--orb-y", `${(curY * 100).toFixed(2)}%`);
    };

    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      const factor = 1 - Math.exp(-dt * 7.5);
      curX += (tgtX - curX) * factor;
      curY += (tgtY - curY) * factor;
      paint();

      if (Math.abs(tgtX - curX) < 0.0008 && Math.abs(tgtY - curY) < 0.0008) {
        curX = tgtX;
        curY = tgtY;
        paint();
        rafId = 0;
        last = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      if (e.clientY >= rect.top - 120 && e.clientY <= rect.bottom + 120) {
        tgtX = clamp01((e.clientX - rect.left) / rect.width);
        tgtY = clamp01((e.clientY - rect.top) / rect.height);
        if (!rafId) rafId = requestAnimationFrame(tick);
      }
    };

    paint();
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="cta-section" aria-labelledby="cta-heading">
      <div className="container">
        <div ref={cardRef} className="cta-card media-reveal">
          <div className="cta-orb" aria-hidden="true" />
          <div className="cta-dots" aria-hidden="true" />

          <div className="cta-content blur-reveal">
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="cta-heading" className="cta-title">
              {titlePrefix}
              <span>{titleAccent}</span>
              {titleSuffix}
            </h2>
            <p className="cta-sub">{sub}</p>
            <a
              className="btn btn-blue"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {buttonLabel}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
