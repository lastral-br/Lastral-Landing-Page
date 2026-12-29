import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { NICHES } from "./data/lastralData";
import { getRouteSeo, renderHeadMetaHtml } from "./seo/seoMeta";

export const PRERENDER_ROUTES = ["/", ...NICHES.map((n) => `/${n.slug}`)];

export function renderRoute(url: string) {
  const seo = getRouteSeo(url);
  const appHtml = renderToString(
    <StrictMode>
      <App initialPath={seo.canonicalPath} />
    </StrictMode>
  );
  const headHtml = renderHeadMetaHtml(seo);

  return {
    canonicalPath: seo.canonicalPath,
    appHtml,
    headHtml,
  };
}
