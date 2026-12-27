import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS_STRIP } from "../data/lastralData";

interface ProjectsStripProps {
  onNavigate: (path: string) => void;
}

export function ProjectsStrip({ onNavigate }: ProjectsStripProps) {
  return (
    <section
      id="projetos"
      className="projects-strip-section"
      aria-label="Projetos finalizados e demonstrações da lastral"
    >
      <div className="container">
        <div className="projects-strip-head blur-reveal">
          <span className="projects-strip-label">
            Projetos finalizados e demonstrações
          </span>
          <span className="projects-strip-hint">
            Abra os projetos finalizados ou explore cada página de solução
          </span>
        </div>

        <div className="projects-grid">
          {PROJECTS_STRIP.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="project-tile"
              onClick={
                item.external
                  ? undefined
                  : (e) => {
                      e.preventDefault();
                      onNavigate(item.href);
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
          ))}
        </div>
      </div>
    </section>
  );
}
