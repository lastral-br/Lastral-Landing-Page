import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, WHATSAPP_URL } from "../data/lastralData";
import { BrandMark } from "./BrandMark";

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = currentPath === "/";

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
    if (!isHome) {
      onNavigate("/");
      window.setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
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
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={isHome ? item.href : `/${item.href}`}
              onClick={(e) => {
                if (!isHome) {
                  e.preventDefault();
                  handleAnchor(item.href);
                }
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="btn btn-secondary"
            href={isHome ? "#solucoes" : "/#solucoes"}
            onClick={(e) => {
              if (!isHome) {
                e.preventDefault();
                handleAnchor("#solucoes");
              }
            }}
          >
            Ver soluções
          </a>
          <a
            className="btn btn-primary"
            href={WHATSAPP_URL}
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
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={isHome ? item.href : `/${item.href}`}
            onClick={(e) => {
              if (!isHome) {
                e.preventDefault();
              }
              handleAnchor(item.href);
            }}
          >
            {item.label}
          </a>
        ))}
        <a
          className="btn btn-blue"
          href={WHATSAPP_URL}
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
