import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS_STRIP, type ProjectTile } from "../data/lastralData";

interface ProjectsStripProps {
  onNavigate: (path: string) => void;
  label?: string;
  hint?: string;
  items?: ProjectTile[];
}

export function ProjectsStrip({
  onNavigate,
  label = "Projetos finalizados e frentes da lastral",
  hint = "Abra projetos reais no ar ou navegue direto para o nicho do seu negócio",
  items = PROJECTS_STRIP,
}: ProjectsStripProps) {
  return (
    <section
      id="projetos"
      className="projects-strip-section"
      aria-label={label}
    >
      <div className="container">
        <div className="projects-strip-head blur-reveal">
          <span className="projects-strip-label">{label}</span>
          <span className="projects-strip-hint">{hint}</span>
        </div>

        <div className="projects-grid">
          {items.map((item) => {
            const isAnchor = !item.external && item.href.startsWith("#");
            return (
              <a
                key={`${item.name}-${item.href}`}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="project-tile"
                onClick={
                  item.external
                    ? undefined
                    : (e) => {
                        e.preventDefault();
                        if (isAnchor) {
                          const target = document.getElementById(
                            item.href.slice(1)
                          );
                          if (target) {
                            target.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            });
                          }
                        } else {
                          onNavigate(item.href);
                        }
                      }
                }
              >
                <div className="project-tile-top">
                  <span
                    className={`project-tile-tag ${item.external ? "is-live" : ""}`}
                  >
                    {item.tag}
                  </span>
                  <span className="project-tile-arrow" aria-hidden="true">
                    {item.external ? (
                      <ArrowUpRight size={16} />
                    ) : (
                      <ArrowRight size={16} />
                    )}
                  </span>
                </div>

                <div>
                  <div className="project-tile-name">{item.name}</div>
                  <div className="project-tile-sub">{item.subtitle}</div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
