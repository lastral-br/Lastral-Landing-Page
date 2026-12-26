import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "../data/lastralData";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="perguntas"
      className="faq-section"
      aria-labelledby="faq-heading"
    >
      <div className="container faq-grid">
        <div className="blur-reveal">
          <p className="eyebrow">Perguntas frequentes</p>
          <h2 id="faq-heading" className="h2-editorial">
            O que quase todo cliente pergunta na primeira conversa.
          </h2>
          <p className="lead-copy" style={{ marginTop: "14px", maxWidth: "380px" }}>
            Respostas diretas sobre prazo, formato de entrega e como adaptamos
            cada solução ao seu negócio.
          </p>
        </div>

        <div className="faq-list blur-reveal">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`faq-item ${isOpen ? "is-open" : ""}`}
              >
                <h3 style={{ margin: 0 }}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    id={`faq-btn-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className="faq-chevron"
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-btn-${idx}`}
                  className="faq-answer-wrap"
                >
                  <div className="faq-answer-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
