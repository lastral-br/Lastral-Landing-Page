import { useEffect, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  NICHES,
  WHATSAPP_URL,
  type ShowcaseItem,
} from "../data/lastralData";

interface HeroShowcaseProps {
  onNavigate: (path: string) => void;
  pill?: string;
  pillHref?: string;
  title?: string;
  subtitle?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  backToHomeLabel?: string;
  items?: ShowcaseItem[];
  initialIndex?: number;
  deckAriaLabel?: string;
  onCenterClick?: (item: ShowcaseItem) => void;
}

const AUTO_CYCLE_MS = 2000;

function getDeckPositionClass(index: number, activeIndex: number, total: number) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;

  if (diff === 0) return "pos-center";
  if (diff === -1) return "pos-left-1";
  if (diff === 1) return "pos-right-1";
  if (total === 4 && Math.abs(diff) === 2) return "pos-back";
  if (diff <= -2) return "pos-left-2";
  return "pos-right-2";
}

export function HeroShowcase({
  onNavigate,
  pill = "Tecnologia pensada para o seu nicho",
  pillHref = "#solucoes",
  title = "Desenvolvemos o produto que sua empresa precisa para crescer.",
  subtitle = "Soluções sob medida para restaurantes, profissionais, comércios locais e operações exclusivas, com entrega rápida e foco em resultado.",
  primaryCtaLabel = "Conversar sobre o seu projeto",
  primaryCtaHref = WHATSAPP_URL,
  secondaryCtaLabel = "Ver nichos atendidos",
  secondaryCtaHref = "#solucoes",
  backToHomeLabel,
  items = NICHES,
  initialIndex,
  deckAriaLabel = "Vitrine interativa dos nichos e soluções lastral",
  onCenterClick,
}: HeroShowcaseProps) {
  const defaultIdx =
    initialIndex ??
    Math.max(
      0,
      items.findIndex((item) => item.id === "personalizado")
    );
  const [activeIndex, setActiveIndex] = useState(defaultIdx);
  const [isPaused, setIsPaused] = useState(false);

  // Reset active index when navigating between Home and different Niche pages
  useEffect(() => {
    setActiveIndex(defaultIdx);
    setIsPaused(false);
  }, [defaultIdx, items]);

  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [activeIndex, isPaused, items.length]);

  const handleCenterAction = (item: ShowcaseItem) => {
    if (onCenterClick) {
      onCenterClick(item);
      return;
    }
    if (item.actionHref.startsWith("#")) {
      const el = document.getElementById(item.actionHref.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (item.actionExternal) {
      window.open(item.actionHref, "_blank", "noopener,noreferrer");
      return;
    }
    onNavigate(item.actionHref);
  };

  return (
    <section id="topo" className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-header">
          {backToHomeLabel && (
            <div className="hero-back-row blur-reveal" style={{ "--reveal-delay": "0ms" } as CSSProperties}>
              <a
                href="/"
                className="subpage-back hero-back-btn"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/");
                }}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>{backToHomeLabel}</span>
              </a>
            </div>
          )}

          <a
            href={pillHref}
            className="hero-pill-beam blur-reveal"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            <span className="hero-pill-inner">
              <span className="hero-pill-dot" aria-hidden="true" />
              <span>{pill}</span>
              <ArrowRight size={13} aria-hidden="true" />
            </span>
          </a>

          <h1
            id="hero-heading"
            className="h1-display blur-reveal"
            style={{ "--reveal-delay": "50ms" } as CSSProperties}
          >
            {title}
          </h1>

          <p
            className="hero-subtitle blur-reveal"
            style={{ "--reveal-delay": "100ms" } as CSSProperties}
          >
            {subtitle}
          </p>

          <div
            className="hero-cta-row blur-reveal"
            style={{ "--reveal-delay": "140ms" } as CSSProperties}
          >
            <a
              className="btn btn-blue"
              href={primaryCtaHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {primaryCtaLabel}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className="btn btn-secondary" href={secondaryCtaHref}>
              {secondaryCtaLabel}
            </a>
          </div>
        </div>

        <div
          className="apple-deck-wrap media-reveal"
          style={{ "--reveal-delay": "160ms" } as CSSProperties}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="apple-deck-stage" aria-label={deckAriaLabel}>
            {items.map((item, idx) => {
              const posClass = getDeckPositionClass(idx, activeIndex, items.length);
              const isCenter = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  className={`apple-window ${posClass}`}
                  onClick={
                    isCenter
                      ? () => handleCenterAction(item)
                      : () => setActiveIndex(idx)
                  }
                  role="button"
                  tabIndex={posClass === "pos-back" ? -1 : 0}
                  aria-label={
                    isCenter
                      ? `Ver detalhes de ${item.title}`
                      : `Trazer ${item.title} para o centro`
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (isCenter) {
                        handleCenterAction(item);
                      } else {
                        setActiveIndex(idx);
                      }
                    }
                  }}
                >
                  <div className="mac-chrome">
                    <div className="window-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="mac-chrome-title">{item.title}</span>
                    <span className="mac-chrome-spacer" aria-hidden="true" />
                  </div>

                  <div className="apple-window-body">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      decoding="async"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
