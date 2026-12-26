import { ArrowUpRight, Check } from "lucide-react";
import { PROCESS_STAGES, WHATSAPP_URL } from "../data/lastralData";

export function WeeklyTimeline() {
  return (
    <section
      id="processo"
      className="timeline-section"
      aria-labelledby="timeline-heading"
    >
      <div className="container">
        <div className="timeline-head">
          <p className="eyebrow blur-reveal">Como trabalhamos</p>
          <h2 id="timeline-heading" className="h2-editorial blur-reveal">
            Do briefing ao produto no ar em três etapas claras.
          </h2>
          <p className="lead-copy blur-reveal">
            Cada projeto avança no ritmo do seu escopo, sempre com entregas
            navegáveis para você validar antes de publicar.
          </p>
          <div className="timeline-actions blur-reveal">
            <a
              className="btn btn-primary"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar diagnóstico
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className="btn btn-secondary" href="#perguntas">
              Ver dúvidas frequentes
            </a>
          </div>
        </div>

        <div className="timeline-ruler" aria-hidden="true" />

        <div className="timeline-grid">
          {PROCESS_STAGES.map((step) => (
            <article key={step.stage} className="timeline-col blur-reveal">
              <p className="timeline-stage">{step.stage}</p>
              <h3>{step.title}</h3>
              <ul className="timeline-list">
                {step.items.map((text) => (
                  <li key={text}>
                    <Check
                      size={15}
                      className="timeline-check"
                      aria-hidden="true"
                    />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
