import { type NicheItem, type ShowcaseItem } from "../data/lastralData";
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
