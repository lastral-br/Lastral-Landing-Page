import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  NAV_LINKS_HOME,
  NAV_LINKS_NICHE,
  WHATSAPP_URL,
  type NicheItem,
} from "../data/lastralData";
import { BrandMark } from "./BrandMark";

interface NavbarProps {
  currentPath: string;
  activeNiche?: NicheItem;
  onNavigate: (path: string) => void;
}

export function Navbar({ activeNiche, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const navLinks = activeNiche ? NAV_LINKS_NICHE : NAV_LINKS_HOME;
  const secondaryLabel = activeNiche ? "Ver soluções" : "Ver nichos";
  const ctaHref = activeNiche ? activeNiche.hero.whatsappUrl : WHATSAPP_URL;

  useEffect(() => {
    let prev = window.scrollY > 10;
    setScrolled(prev);
    const onScroll = () => {
      const next = window.scrollY > 10;
      if (next !== prev) {
        prev = next;
        setScrolled(next);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchor = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`navbar-wrap ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a
          href="/"
          className="brand-link"
          aria-label="lastral, voltar ao início"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            onNavigate("/");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <BrandMark height={25} />
        </a>

        <nav className="nav-links" aria-label="Navegação principal">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleAnchor(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="btn btn-secondary"
            href="#solucoes"
            onClick={(e) => {
              e.preventDefault();
              handleAnchor("#solucoes");
            }}
          >
            {secondaryLabel}
          </a>
          <a
            className="btn btn-primary"
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar com a equipe
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="nav-mobile-btn"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <nav
        className={`nav-mobile-drawer ${open ? "is-open" : ""}`}
        aria-label="Navegação móvel"
      >
        {navLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              handleAnchor(item.href);
            }}
          >
            {item.label}
          </a>
        ))}
        {activeNiche && (
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              onNavigate("/");
            }}
          >
            Todos os nichos
          </a>
        )}
        <a
          className="btn btn-blue"
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          Falar no WhatsApp
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
