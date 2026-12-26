import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SOLUTIONS } from "../data/lastralData";

interface StickySolutionsProps {
  onNavigate: (path: string) => void;
}

export function StickySolutions({ onNavigate }: StickySolutionsProps) {
  const [activeId, setActiveId] = useState(SOLUTIONS[0].id);

  useEffect(() => {
    const sections = SOLUTIONS.map((item) =>
      document.getElementById(item.anchorId)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const match = SOLUTIONS.find(
            (s) => s.anchorId === visible[0].target.id
          );
          if (match) setActiveId(match.id);
        }
      },
      { rootMargin: "-20% 0px -48% 0px", threshold: [0.1, 0.35, 0.65] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSolution = (anchorId: string, id: string) => {
    setActiveId(id);
    const el = document.getElementById(anchorId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="solucoes"
      className="sticky-solutions-section"
      aria-labelledby="solutions-heading"
    >
      <div className="sticky-header-band">
        <div className="container">
          <p className="eyebrow blur-reveal">Nossas soluções</p>
          <div className="sticky-header-row">
            <h2 id="solutions-heading" className="h2-editorial blur-reveal">
              Soluções desenhadas para resolver problemas reais do seu negócio.
            </h2>
            <p className="lead-copy blur-reveal">
              De páginas rápidas e automações no WhatsApp até software exclusivo
              feito sob medida para a rotina da sua empresa.
            </p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="sticky-shell">
          <aside className="sticky-aside" aria-label="Navegação das soluções">
            <nav className="sticky-rail">
              {SOLUTIONS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`sticky-rail-item ${isActive ? "is-active" : ""}`}
                    onClick={() => scrollToSolution(item.anchorId, item.id)}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {item.title}
                    <span className="sticky-rail-meta">{item.railMeta}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="sticky-stream">
            {SOLUTIONS.map((item) => (
              <article
                key={item.id}
                id={item.anchorId}
                className="stream-chapter"
              >
                <div className="stream-chapter-head">
                  <h3 className="stream-headline blur-reveal">
                    {item.headlineStrong}
                    <span>{item.headlineSoft}</span>
                  </h3>
                  <div className="stream-chapter-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onNavigate(`/solucoes/${item.slug}`)}
                    >
                      Explorar solução
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="stream-canvas media-reveal">
                  {item.secondaryImage ? (
                    <div className="stream-canvas-dual">
                      <figure className="stream-dual-item">
                        <div className="stream-canvas-frame">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        {item.galleryLabels && (
                          <figcaption className="stream-dual-caption">
                            {item.galleryLabels[0]}
                          </figcaption>
                        )}
                      </figure>
                      <figure className="stream-dual-item">
                        <div className="stream-canvas-frame">
                          <img
                            src={item.secondaryImage}
                            alt={item.secondaryImageAlt ?? item.imageAlt}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        {item.galleryLabels && (
                          <figcaption className="stream-dual-caption">
                            {item.galleryLabels[1]}
                          </figcaption>
                        )}
                      </figure>
                    </div>
                  ) : (
                    <div className="stream-canvas-frame">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  )}
                </div>

                <div className="stream-subgrid">
                  {item.cards.map((card) => (
                    <div key={card.title} className="stream-subcell blur-reveal">
                      <h4>{card.title}</h4>
                      <p>{card.body}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
