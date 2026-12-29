import { useEffect, useState } from "react";
import { CoreCapabilities } from "./components/CoreCapabilities";
import { DarkAuthority } from "./components/DarkAuthority";
import { FaqAccordion } from "./components/FaqAccordion";
import { Footer } from "./components/Footer";
import { HeroShowcase } from "./components/HeroShowcase";
import { MagneticCta } from "./components/MagneticCta";
import { Navbar } from "./components/Navbar";
import { ProjectsStrip } from "./components/ProjectsStrip";
import { ScrollManifesto } from "./components/ScrollManifesto";
import { SolutionSubpage } from "./components/SolutionSubpage";
import { StickySolutions } from "./components/StickySolutions";
import { WeeklyTimeline } from "./components/WeeklyTimeline";
import {
  HOME_META,
  LEGACY_SOLUTION_REDIRECTS,
  NICHES,
} from "./data/lastralData";
import { useBlurReveal } from "./hooks/useBlurReveal";

function normalizePath(pathname: string) {
  return pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname || "/";
}

function resolveCanonicalPath(pathname: string) {
  const clean = normalizePath(pathname);
  return LEGACY_SOLUTION_REDIRECTS[clean] ?? clean;
}

export function App() {
  const [path, setPath] = useState(() =>
    resolveCanonicalPath(window.location.pathname)
  );

  useBlurReveal(path);

  useEffect(() => {
    const raw = normalizePath(window.location.pathname);
    const canonical = resolveCanonicalPath(raw);
    if (canonical !== raw) {
      window.history.replaceState({}, "", canonical);
      setPath(canonical);
    }
  }, []);

  useEffect(() => {
    const onPop = () => setPath(resolveCanonicalPath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const activeNiche = NICHES.find((n) => `/${n.slug}` === path);

  useEffect(() => {
    document.title = activeNiche ? activeNiche.metaTitle : HOME_META.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute(
        "content",
        activeNiche ? activeNiche.metaDescription : HOME_META.description
      );
    }
  }, [activeNiche]);

  const navigate = (nextPath: string) => {
    const clean = resolveCanonicalPath(nextPath);
    if (clean !== path) {
      window.history.pushState({}, "", clean);
      setPath(clean);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <>
      <Navbar
        currentPath={path}
        activeNiche={activeNiche}
        onNavigate={navigate}
      />
      <main>
        {activeNiche ? (
          <SolutionSubpage niche={activeNiche} onNavigate={navigate} />
        ) : (
          <>
            <HeroShowcase onNavigate={navigate} />
            <ProjectsStrip onNavigate={navigate} />
            <ScrollManifesto />
            <StickySolutions onNavigate={navigate} />
            <WeeklyTimeline />
            <CoreCapabilities />
            <DarkAuthority />
            <FaqAccordion />
            <MagneticCta />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} />
    </>
  );
}

export default App;
