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
import { SOLUTIONS } from "./data/lastralData";
import { useBlurReveal } from "./hooks/useBlurReveal";

function normalizePath(pathname: string) {
  return pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname || "/";
}

export function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useBlurReveal(path);

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (nextPath: string) => {
    const clean = normalizePath(nextPath);
    if (clean !== path) {
      window.history.pushState({}, "", clean);
      setPath(clean);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const activeSolution = path.startsWith("/solucoes/")
    ? SOLUTIONS.find((s) => `/solucoes/${s.slug}` === path)
    : undefined;

  return (
    <>
      <Navbar currentPath={path} onNavigate={navigate} />
      <main>
        {activeSolution ? (
          <SolutionSubpage solution={activeSolution} onNavigate={navigate} />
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
