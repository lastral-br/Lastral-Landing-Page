import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  SOLUTIONS,
  type SolutionItem,
  whatsappForSolution,
} from "../data/lastralData";
import { MagneticCta } from "./MagneticCta";
import { WeeklyTimeline } from "./WeeklyTimeline";

interface SolutionSubpageProps {
  solution: SolutionItem;
  onNavigate: (path: string) => void;
}

export function SolutionSubpage({ solution, onNavigate }: SolutionSubpageProps) {
  const ctaLink = whatsappForSolution(solution.title);
  const otherSolutions = SOLUTIONS.filter((s) => s.slug !== solution.slug);

  return (
    <div>
      <section className="subpage-hero" aria-labelledby="subpage-title">
        <div className="container">
          <button
            type="button"
            className="subpage-back"
            onClick={() => onNavigate("/")}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Voltar para a página inicial</span>
          </button>

          <div className="subpage-hero-grid">
            <div>
              <p className="eyebrow blur-reveal">{solution.subpage.eyebrow}</p>
              <h1 id="subpage-title" className="h1-display blur-reveal">
                {solution.subpage.heroTitle}
              </h1>
              <p
                className="lead-copy blur-reveal"
                style={{ marginTop: "18px", maxWidth: "560px" }}
              >
                {solution.subpage.heroLead}
              </p>

              <div
                className="blur-reveal"
                style={{
                  marginTop: "26px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <a
                  className="btn btn-blue"
                  href={ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Falar sobre {solution.shortTitle}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                {solution.subpage.referenceLink && (
                  <a
                    className="btn btn-secondary"
                    href={solution.subpage.referenceLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {solution.subpage.referenceLink.label}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="subpage-preview-window media-reveal">
              <div className="mac-chrome">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="mac-chrome-title">{solution.title}</span>
                <span className="mac-chrome-spacer" aria-hidden="true" />
              </div>
              <div className="apple-window-body">
                <img
                  src={solution.image}
                  alt={solution.imageAlt}
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="subpage-band">
        <div className="container">
          <p className="eyebrow blur-reveal">Entrega prática</p>
          <h2 className="h2-editorial blur-reveal">
            {solution.subpage.deliverablesTitle}
          </h2>

          {solution.secondaryImage && (
            <div
              className="stream-canvas-dual media-reveal"
              style={{ marginTop: "28px" }}
            >
              <figure className="stream-dual-item">
                <div className="stream-canvas-frame">
                  <img
                    src={solution.image}
                    alt={solution.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                {solution.galleryLabels && (
                  <figcaption className="stream-dual-caption">
                    {solution.galleryLabels[0]}
                  </figcaption>
                )}
              </figure>
              <figure className="stream-dual-item">
                <div className="stream-canvas-frame">
                  <img
                    src={solution.secondaryImage}
                    alt={solution.secondaryImageAlt ?? solution.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                {solution.galleryLabels && (
                  <figcaption className="stream-dual-caption">
                    {solution.galleryLabels[1]}
                  </figcaption>
                )}
              </figure>
            </div>
          )}

          <div className="subpage-deliverables">
            {solution.subpage.deliverables.map((item, idx) => (
              <article key={item.title} className="subpage-card blur-reveal">
                <span className="subpage-card-index">0{idx + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Horizontal hairline grid matching Home visual language */}
      <section className="subpage-band subpage-forwho-band">
        <div className="container">
          <div className="subpage-forwho-head">
            <div className="blur-reveal">
              <p className="eyebrow">Quando escolher</p>
              <h2 className="h2-editorial">{solution.subpage.forWhoTitle}</h2>
            </div>
            <p className="lead-copy blur-reveal">
              Três sinais práticos de que {solution.shortTitle} é o passo certo
              para o momento atual da sua operação.
            </p>
          </div>

          <div className="subpage-forwho-grid">
            {solution.subpage.forWho.map((point, idx) => (
              <article
                key={point}
                className="subpage-forwho-cell blur-reveal"
              >
                <div className="subpage-forwho-top">
                  <span className="subpage-forwho-num">
                    CENÁRIO 0{idx + 1}
                  </span>
                  <span className="subpage-forwho-check" aria-hidden="true">
                    <Check size={15} />
                  </span>
                </div>
                <p>{point}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Horizontal solutions switcher matching ProjectsStrip hairline grid */}
      <section
        className="subpage-switcher-band"
        aria-label="Outras soluções da lastral"
      >
        <div className="container">
          <div className="projects-strip-head blur-reveal">
            <span className="projects-strip-label">
              Outras soluções da lastral
            </span>
            <span className="projects-strip-hint">
              Explore o restante das frentes e veja como elas se complementam
            </span>
          </div>

          <div className="subpage-switcher-grid">
            {otherSolutions.map((other) => (
              <button
                key={other.slug}
                type="button"
                className="subpage-switcher-tile"
                onClick={() => onNavigate(`/solucoes/${other.slug}`)}
              >
                <div className="project-tile-top">
                  <span className="project-tile-tag">{other.badge}</span>
                  <span className="project-tile-arrow" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                </div>
                <div style={{ textAlign: "left" }}>
                  <div className="project-tile-name">{other.title}</div>
                  <div className="project-tile-sub">{other.railMeta}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <WeeklyTimeline />
      <MagneticCta />
    </div>
  );
}
