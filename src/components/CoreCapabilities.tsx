import {
  ArrowUpRight,
  Gauge,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CAPABILITIES_MINI, WHATSAPP_URL } from "../data/lastralData";

const MINI_ICONS = [Sparkles, Layers, Gauge, ShieldCheck];

export function CoreCapabilities() {
  return (
    <section
      id="capacidades"
      className="capabilities-section"
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <p className="eyebrow blur-reveal">Capacidades estruturais</p>

        {/* Exact Plane alignment: H2 left + intro right sharing same top, buttons under H2 left */}
        <div className="capabilities-heading-row">
          <div className="blur-reveal">
            <h2 id="capabilities-heading" className="h2-editorial">
              Estrutura flexível para cada etapa do seu crescimento.
            </h2>
            <div className="capabilities-actions-left">
              <a
                className="btn btn-primary"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Montar escopo
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="btn btn-secondary" href="#padrao">
                Como entregamos
              </a>
            </div>
          </div>

          <div className="capabilities-intro-right blur-reveal">
            <p className="lead-copy">
              Juntamos design direto, código rápido e automações práticas para
              colocar páginas, painéis e softwares sob medida rodando no ritmo
              real da sua empresa.
            </p>
          </div>
        </div>

        <div className="capabilities-dual">
          <article className="cap-feature-card is-dark-tint media-reveal">
            <div className="blur-reveal">
              <h3>Páginas prontas para converter desde o primeiro acesso</h3>
              <p>
                Visual forte, leitura limpa no celular e estrutura pensada para
                quem chega por anúncio ou indicação chamar sua equipe.
              </p>
            </div>

            <div className="cap-visual-shot">
              <img
                src="/previews/hero-landing.webp"
                alt="Projeto publicado Órion Elite"
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>

          <article className="cap-feature-card media-reveal">
            <div className="blur-reveal">
              <h3>Painéis claros para acompanhar sua operação ao vivo</h3>
              <p>
                Chega de cruzar planilhas no fim da semana. Visualize vendas,
                atendimentos e metas em uma interface simples de ler.
              </p>
            </div>

            <div className="cap-visual-shot">
              <img
                src="/previews/hero-dashboard.webp"
                alt="Dashboard de acompanhamento comercial"
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>
        </div>

        <div className="cap-mini-grid">
          {CAPABILITIES_MINI.map((item, idx) => {
            const Icon = MINI_ICONS[idx % MINI_ICONS.length];
            return (
              <article key={item.title} className="cap-mini-card blur-reveal">
                <span className="cap-mini-icon" aria-hidden="true">
                  <Icon size={17} />
                </span>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
