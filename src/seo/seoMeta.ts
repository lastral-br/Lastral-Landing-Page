import {
  FAQ_ITEMS,
  HOME_META,
  NICHES,
  PROJECTS_STRIP,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_URL,
  type NicheItem,
} from "../data/lastralData";

export interface RouteSeoData {
  canonicalPath: string;
  canonicalUrl: string;
  title: string;
  description: string;
  ogImageUrl: string;
  ogAlt: string;
  jsonLd: Record<string, unknown>;
}

function buildOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "Lastral Tecnologia",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/og/og-home.jpg`,
      width: 1200,
      height: 630,
    },
    image: `${SITE_URL}/og/og-home.jpg`,
    telephone: "+55-83-99127-1934",
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+55-83-99127-1934",
        contactType: "sales",
        availableLanguage: ["Portuguese"],
        url: WHATSAPP_URL,
      },
    ],
  };
}

function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: HOME_META.description,
        inLanguage: "pt-BR",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: SITE_NAME,
        url: SITE_URL,
        image: `${SITE_URL}/og/og-home.jpg`,
        telephone: "+55-83-99127-1934",
        description: HOME_META.description,
        areaServed: {
          "@type": "Country",
          name: "Brasil",
        },
        provider: { "@id": `${SITE_URL}/#organization` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Soluções digitais por nicho da lastral",
          itemListElement: NICHES.map((niche, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: niche.title,
              description: niche.metaDescription,
              url: `${SITE_URL}/${niche.slug}`,
            },
          })),
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Projetos publicados pela lastral",
        itemListElement: PROJECTS_STRIP.filter((p) => p.external).map(
          (project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.name,
            description: project.subtitle,
            url: project.href,
          })
        ),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

function buildNicheJsonLd(niche: NicheItem) {
  const pageUrl = `${SITE_URL}/${niche.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: niche.metaTitle,
        description: niche.metaDescription,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${pageUrl}#service` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: niche.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `${SITE_NAME} para ${niche.title}`,
        serviceType: niche.title,
        description: niche.metaDescription,
        url: pageUrl,
        image: `${SITE_URL}${niche.ogImage}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: {
          "@type": "Country",
          name: "Brasil",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Soluções para ${niche.title}`,
          itemListElement: niche.solutions.map((solution, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: solution.title,
              description: `${solution.headlineStrong}${solution.headlineSoft}`,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: niche.faqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function getRouteSeo(pathname: string): RouteSeoData {
  const clean =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname || "/";
  const niche = NICHES.find((n) => `/${n.slug}` === clean);

  if (niche) {
    return {
      canonicalPath: `/${niche.slug}`,
      canonicalUrl: `${SITE_URL}/${niche.slug}`,
      title: niche.metaTitle,
      description: niche.metaDescription,
      ogImageUrl: `${SITE_URL}${niche.ogImage}`,
      ogAlt: niche.ogAlt,
      jsonLd: buildNicheJsonLd(niche),
    };
  }

  return {
    canonicalPath: "/",
    canonicalUrl: `${SITE_URL}/`,
    title: HOME_META.title,
    description: HOME_META.description,
    ogImageUrl: `${SITE_URL}${HOME_META.ogImage}`,
    ogAlt: HOME_META.ogAlt,
    jsonLd: buildHomeJsonLd(),
  };
}

function escapeAttr(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeText(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function renderHeadMetaHtml(seo: RouteSeoData): string {
  const jsonLdStr = JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c");
  return [
    `<title>${escapeText(seo.title)}</title>`,
    `    <meta name="description" content="${escapeAttr(seo.description)}" />`,
    `    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `    <link rel="canonical" href="${escapeAttr(seo.canonicalUrl)}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:locale" content="pt_BR" />`,
    `    <meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    `    <meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `    <meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    `    <meta property="og:url" content="${escapeAttr(seo.canonicalUrl)}" />`,
    `    <meta property="og:image" content="${escapeAttr(seo.ogImageUrl)}" />`,
    `    <meta property="og:image:type" content="image/jpeg" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="${escapeAttr(seo.ogAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `    <meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `    <meta name="twitter:image" content="${escapeAttr(seo.ogImageUrl)}" />`,
    `    <meta name="twitter:image:alt" content="${escapeAttr(seo.ogAlt)}" />`,
    `    <script type="application/ld+json">${jsonLdStr}</script>`,
  ].join("\n");
}
