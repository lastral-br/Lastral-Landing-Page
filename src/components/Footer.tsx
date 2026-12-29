import {
  NICHES,
  PROJECTS_STRIP,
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
              Desenvolvemos soluções digitais sob medida por nicho de negócio:
              restaurantes, profissionais, comércios locais e projetos
              exclusivos.
            </p>
          </div>

          <div>
            <p className="footer-col-title">Nichos</p>
            <ul className="footer-links">
              {NICHES.map((item) => (
                <li key={item.slug}>
                  <a
                    href={`/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/${item.slug}`);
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
                  href="#processo"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("processo")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Como trabalhamos
                </a>
              </li>
              <li>
                <a
                  href="#perguntas"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("perguntas")
                      ?.scrollIntoView({ behavior: "smooth" });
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
            Restaurantes · Profissionais e Clínicas · Comércios · Projetos Sob
            Medida
          </span>
        </div>
      </div>
    </footer>
  );
}
