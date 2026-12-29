import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { NICHES, type ShowcaseItem } from "../data/lastralData";

interface StickySolutionsProps {
  onNavigate: (path: string) => void;
  eyebrow?: string;
  heading?: string;
  lead?: string;
  railAriaLabel?: string;
  items?: ShowcaseItem[];
}

export function StickySolutions({
  onNavigate,
  eyebrow = "Nichos que atendemos",
  heading = "Escolha o seu segmento e veja as soluções feitas para a sua rotina.",
  lead = "Em vez de uma lista genérica de serviços técnicos, organizamos cada entrega para a realidade comercial de quem compra.",
  railAriaLabel = "Navegação dos nichos",
  items = NICHES,
}: StickySolutionsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const railRef = useRef<HTMLElement | null>(null);
  const railItemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    setActiveId(items[0]?.id ?? "");
  }, [items]);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.anchorId))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const match = items.find(
            (s) => s.anchorId === visible[0].target.id
          );
          if (match) setActiveId(match.id);
        }
      },
      { rootMargin: "-20% 0px -48% 0px", threshold: [0.1, 0.35, 0.65] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [items]);

  // Keep active horizontal pill centered inside the mobile sticky rail without triggering vertical scroll
  useEffect(() => {
    const rail = railRef.current;
    const btn = railItemRefs.current[activeId];
    if (!rail || !btn) return;
    if (rail.scrollWidth <= rail.clientWidth) return;

    const targetLeft =
      btn.offsetLeft - rail.clientWidth / 2 + btn.offsetWidth / 2;
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeId]);

  const scrollToItem = (anchorId: string, id: string) => {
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
          <p className="eyebrow blur-reveal">{eyebrow}</p>
          <div className="sticky-header-row">
            <h2 id="solutions-heading" className="h2-editorial blur-reveal">
              {heading}
            </h2>
            <p className="lead-copy blur-reveal">{lead}</p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="sticky-shell">
          <aside className="sticky-aside" aria-label={railAriaLabel}>
            <nav ref={railRef} className="sticky-rail">
              {items.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      railItemRefs.current[item.id] = el;
                    }}
                    type="button"
                    className={`sticky-rail-item ${isActive ? "is-active" : ""}`}
                    onClick={() => scrollToItem(item.anchorId, item.id)}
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
            {items.map((item) => (
              <article
                key={item.id}
                id={item.anchorId}
                className="stream-chapter"
              >
                <div className="stream-chapter-head">
                  <div className="stream-chapter-kicker">
                    <span className="stream-chapter-title">{item.title}</span>
                    <span className="stream-chapter-badge">{item.badge}</span>
                  </div>
                  <h3 className="stream-headline blur-reveal">
                    {item.headlineStrong}
                    <span>{item.headlineSoft}</span>
                  </h3>
                  <div className="stream-chapter-actions">
                    {item.actionExternal ? (
                      <a
                        className="btn btn-secondary btn-sm"
                        href={item.actionHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.actionLabel}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        className="btn btn-secondary btn-sm"
                        href={item.actionHref}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.actionHref);
                        }}
                      >
                        {item.actionLabel}
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    )}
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
