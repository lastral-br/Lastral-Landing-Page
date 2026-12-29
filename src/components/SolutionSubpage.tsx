import { ArrowRight } from "lucide-react";
import { NICHES, type NicheItem, type ShowcaseItem } from "../data/lastralData";
import { CoreCapabilities } from "./CoreCapabilities";
import { DarkAuthority } from "./DarkAuthority";
import { FaqAccordion } from "./FaqAccordion";
import { HeroShowcase } from "./HeroShowcase";
import { MagneticCta } from "./MagneticCta";
import { ProjectsStrip } from "./ProjectsStrip";
import { ScrollManifesto } from "./ScrollManifesto";
import { StickySolutions } from "./StickySolutions";
import { WeeklyTimeline } from "./WeeklyTimeline";

interface SolutionSubpageProps {
  niche: NicheItem;
  onNavigate: (path: string) => void;
}

export function SolutionSubpage({ niche, onNavigate }: SolutionSubpageProps) {
  const otherNiches = NICHES.filter((n) => n.slug !== niche.slug);

  const handleHeroCenterClick = (item: ShowcaseItem) => {
    const el = document.getElementById(item.anchorId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div>
      <HeroShowcase
        onNavigate={onNavigate}
        backToHomeLabel="Todos os nichos da lastral"
        pill={niche.hero.pill}
        pillHref="#solucoes"
        title={niche.hero.title}
        subtitle={niche.hero.subtitle}
        primaryCtaLabel={niche.hero.primaryCtaLabel}
        primaryCtaHref={niche.hero.whatsappUrl}
        secondaryCtaLabel={niche.hero.secondaryCtaLabel}
        secondaryCtaHref="#solucoes"
        items={niche.solutions}
        initialIndex={0}
        deckAriaLabel={`Vitrine interativa de soluções para ${niche.title}`}
        onCenterClick={handleHeroCenterClick}
      />

      <ProjectsStrip
        onNavigate={onNavigate}
        label={niche.projectsStrip.label}
        hint={niche.projectsStrip.hint}
        items={niche.projectsStrip.items}
      />

      <ScrollManifesto
        eyebrow={niche.manifestoEyebrow}
        segments={niche.manifestoSegments}
      />

      <StickySolutions
        onNavigate={onNavigate}
        eyebrow={niche.solutionsSection.eyebrow}
        heading={niche.solutionsSection.heading}
        lead={niche.solutionsSection.lead}
        railAriaLabel={`Navegação das soluções para ${niche.title}`}
        items={niche.solutions}
      />

      <WeeklyTimeline />
      <CoreCapabilities />
      <DarkAuthority />

      <FaqAccordion
        heading={niche.faqHeading}
        lead={niche.faqLead}
        items={niche.faqItems}
      />

      <section
        className="subpage-switcher-band"
        aria-label="Outros nichos atendidos pela lastral"
      >
        <div className="container">
          <div className="projects-strip-head blur-reveal">
            <span className="projects-strip-label">
              Outros nichos atendidos pela lastral
            </span>
            <span className="projects-strip-hint">
              Conheça as outras páginas dedicadas ou volte para a visão geral
            </span>
          </div>

          <div className="subpage-switcher-grid subpage-switcher-grid--3">
            {otherNiches.map((other) => (
              <button
                key={other.slug}
                type="button"
                className="subpage-switcher-tile"
                onClick={() => onNavigate(`/${other.slug}`)}
              >
                <div className="project-tile-top">
                  <span className="project-tile-tag">{other.badge}</span>
                  <span className="project-tile-arrow" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                </div>
                <div style={{ textAlign: "left" }}>
                  <div className="project-tile-name">{other.title}</div>
                  <div className="project-tile-sub">{other.railMeta}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <MagneticCta
        eyebrow={niche.cta.eyebrow}
        titlePrefix={niche.cta.titlePrefix}
        titleAccent={niche.cta.titleAccent}
        titleSuffix={niche.cta.titleSuffix}
        sub={niche.cta.sub}
        buttonLabel={niche.cta.buttonLabel}
        href={niche.cta.href}
      />
    </div>
  );
}
