import { useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SOLUTIONS, WHATSAPP_URL } from "../data/lastralData";

interface HeroShowcaseProps {
  onNavigate: (path: string) => void;
}

function getDeckPositionClass(index: number, activeIndex: number, total: number) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;

  if (diff === 0) return "pos-center";
  if (diff === -1) return "pos-left-1";
  if (diff === 1) return "pos-right-1";
  if (diff <= -2) return "pos-left-2";
  return "pos-right-2";
}

export function HeroShowcase({ onNavigate }: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SOLUTIONS[activeIndex];

  return (
    <section id="topo" className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-header">
          <a
            href="#solucoes"
            className="hero-pill-beam blur-reveal"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            <span className="hero-pill-inner">
              <span className="hero-pill-dot" aria-hidden="true" />
              <span>Produtos digitais para escalar operações</span>
              <ArrowRight size={13} aria-hidden="true" />
            </span>
          </a>

          <h1
            id="hero-heading"
            className="h1-display blur-reveal"
            style={{ "--reveal-delay": "50ms" } as CSSProperties}
          >
            Desenvolvemos o produto que sua empresa precisa para crescer.
          </h1>

          <p
            className="hero-subtitle blur-reveal"
            style={{ "--reveal-delay": "100ms" } as CSSProperties}
          >
            Criamos landing pages rápidas, software personalizado, automações no
            WhatsApp, dashboards e cardápios digitais com opção 3D.
          </p>

          <div
            className="hero-cta-row blur-reveal"
            style={{ "--reveal-delay": "140ms" } as CSSProperties}
          >
            <a
              className="btn btn-blue"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Conversar sobre o seu projeto
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className="btn btn-secondary" href="#solucoes">
              Ver soluções
            </a>
          </div>
        </div>

        <div
          className="apple-deck-wrap media-reveal"
          style={{ "--reveal-delay": "160ms" } as CSSProperties}
        >
          <div
            className="apple-deck-tabs"
            role="tablist"
            aria-label="Selecione uma solução para visualizar"
          >
            {SOLUTIONS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`deck-pill-btn ${idx === activeIndex ? "is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              >
                {item.shortTitle}
              </button>
            ))}
          </div>

          <div className="apple-deck-stage">
            {SOLUTIONS.map((item, idx) => {
              const posClass = getDeckPositionClass(idx, activeIndex, SOLUTIONS.length);
              const isCenter = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  className={`apple-window ${posClass}`}
                  onClick={isCenter ? undefined : () => setActiveIndex(idx)}
                  role={isCenter ? undefined : "button"}
                  tabIndex={isCenter ? -1 : 0}
                  aria-label={isCenter ? undefined : `Trazer ${item.title} para o centro`}
                  onKeyDown={(e) => {
                    if (!isCenter && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      setActiveIndex(idx);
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

          <div className="apple-deck-caption">
            <p>
              <strong>{current.title}:</strong> {current.summary}
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate(`/solucoes/${current.slug}`)}
            >
              Ver página de {current.shortTitle}
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
