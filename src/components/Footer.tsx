import {
  PROJECTS_STRIP,
  SOLUTIONS,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "../data/lastralData";
import { BrandMark } from "./BrandMark";

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a
              href="/"
              className="brand-link"
              aria-label="lastral, voltar ao início"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <BrandMark height={24} />
            </a>
            <p className="footer-tagline">
              Desenvolvemos landing pages, software personalizado, automações,
              dashboards e cardápios digitais para empresas crescerem com
              clareza.
            </p>
          </div>

          <div>
            <p className="footer-col-title">Soluções</p>
            <ul className="footer-links">
              {SOLUTIONS.map((item) => (
                <li key={item.slug}>
                  <a
                    href={`/solucoes/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/solucoes/${item.slug}`);
                    }}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-col-title">Projetos finalizados</p>
            <ul className="footer-links">
              {PROJECTS_STRIP.filter((p) => p.external).map((p) => (
                <li key={p.name}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-col-title">Contato</p>
            <ul className="footer-links">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href="/#processo"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/");
                    window.setTimeout(() => {
                      document
                        .getElementById("processo")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }, 60);
                  }}
                >
                  Como trabalhamos
                </a>
              </li>
              <li>
                <a
                  href="/#perguntas"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/");
                    window.setTimeout(() => {
                      document
                        .getElementById("perguntas")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }, 60);
                  }}
                >
                  Dúvidas frequentes
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} lastral. Todos os direitos reservados.
          </span>
          <span>
            Landing Pages · Software Personalizado · Automação · Dashboards ·
            Cardápio Digital + 3D
          </span>
        </div>
      </div>
    </footer>
  );
}
