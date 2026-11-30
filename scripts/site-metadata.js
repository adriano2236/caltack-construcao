import { metadata, netlifyUrl, pagesUrl, routeUrl, siteName } from "../src/seo.js";

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

const heroImages = {
  "/servicos": ["obra4", 2125],
  "/quem-somos": ["obra1", 1920],
  "/diferencial": ["obra6", 1200],
  "/trabalhos": ["obra2", 1312],
};

function preloadHero(path, base) {
  // A single document serves every hash route on GitHub Pages.
  if (base === pagesUrl) return [];
  if (path === "/") {
    return [
      '<link rel="preload" as="image" href="/predio-mobile.webp" media="(max-width: 600px)" fetchpriority="high" />',
      '<link rel="preload" as="image" href="/predio.webp" media="(width > 600px)" fetchpriority="high" />',
    ];
  }

  const [image, width] = heroImages[path];
  return [`<link rel="preload" as="image" imagesrcset="/${image}-768.webp 768w, /${image}.webp ${width}w" imagesizes="100vw" fetchpriority="high" />`];
}

function headTags(path, base) {
  const { title, description } = metadata[path];
  const url = routeUrl(path, base);
  const image = new URL("caltack-compartilhamento.jpg", base).href;
  const properties = {
    "og:type": "website",
    "og:locale": "pt_BR",
    "og:site_name": siteName,
    "og:title": title,
    "og:description": description,
    "og:url": url,
    "og:image": image,
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": "Edifício usado como imagem de apresentação do portfólio Caltack Construção",
  };

  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    ...preloadHero(path, base),
    ...Object.entries(properties).map(([property, value]) =>
      `<meta property="${property}" content="${escapeHtml(value)}" />`),
  ].join("\n    ");
}

const placeholder = "<!-- site-metadata -->";

export default function siteMetadata(githubPages) {
  const base = githubPages ? pagesUrl : netlifyUrl;
  const paths = githubPages ? ["/"] : Object.keys(metadata);

  return {
    name: "caltack-site-metadata",
    transformIndexHtml: {
      order: "post",
      handler: html => html.replace(placeholder, headTags("/", base)),
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const homepage = bundle["index.html"].source;
        const defaultHead = headTags("/", base);

        for (const path of paths.slice(1)) {
          this.emitFile({
            type: "asset",
            fileName: path.slice(1) + "/index.html",
            source: homepage.replace(defaultHead, headTags(path, base)),
          });
        }

        const sitemap = paths.map(path => `  <url><loc>${routeUrl(path, base)}</loc></url>`).join("\n");
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`,
        });
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: `User-agent: *\nAllow: /\nSitemap: ${new URL("sitemap.xml", base)}\n`,
        });
      },
    },
  };
}
