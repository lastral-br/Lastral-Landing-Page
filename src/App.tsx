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
import { LEGACY_SOLUTION_REDIRECTS, NICHES } from "./data/lastralData";
import { useBlurReveal } from "./hooks/useBlurReveal";
import { getRouteSeo } from "./seo/seoMeta";

function normalizePath(pathname: string) {
  return pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname || "/";
}

function resolveCanonicalPath(pathname: string) {
  const clean = normalizePath(pathname);
  return LEGACY_SOLUTION_REDIRECTS[clean] ?? clean;
}

function upsertMeta(selector: string, attr: "content" | "href", value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps = {}) {
  const [path, setPath] = useState(() =>
    resolveCanonicalPath(
      initialPath ??
        (typeof window !== "undefined" ? window.location.pathname : "/")
    )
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
    const seo = getRouteSeo(path);
    document.title = seo.title;
    upsertMeta('meta[name="description"]', "content", seo.description);
    upsertMeta('link[rel="canonical"]', "href", seo.canonicalUrl);
    upsertMeta('meta[property="og:title"]', "content", seo.title);
    upsertMeta('meta[property="og:description"]', "content", seo.description);
    upsertMeta('meta[property="og:url"]', "content", seo.canonicalUrl);
    upsertMeta('meta[property="og:image"]', "content", seo.ogImageUrl);
    upsertMeta('meta[property="og:image:alt"]', "content", seo.ogAlt);
    upsertMeta('meta[name="twitter:title"]', "content", seo.title);
    upsertMeta('meta[name="twitter:description"]', "content", seo.description);
    upsertMeta('meta[name="twitter:image"]', "content", seo.ogImageUrl);
  }, [path]);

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
