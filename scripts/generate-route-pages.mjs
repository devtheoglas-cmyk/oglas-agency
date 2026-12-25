import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

const root = process.cwd();
const dist = path.join(root, "dist");
const siteUrl = "https://www.oglasglobal.com";

const routes = [
  {
    path: "/",
    title: "Branding Agency in Dubai | Oglas Global",
    description:
      "Oglas Global is a branding agency in Dubai offering brand strategy, visual identity, web design, digital marketing, UX/UI design and web development.",
  },
  {
    path: "/about",
    title: "About Oglas Global | Dubai Branding Agency",
    description:
      "Learn about Oglas Global, a Dubai-based branding agency, our story, services, process, selected work, clients, leadership and creative team.",
  },
  {
    path: "/works",
    title: "Branding & Creative Portfolio in Dubai | Oglas Global",
    description:
      "Explore Oglas Global's creative portfolio in Dubai, showcasing branding, web design, apps and social media projects created for growing brands.",
  },
  {
    path: "/works/fishwala",
    title: "Fishwala Branding Case Study | Oglas Global",
    description:
      "Explore Oglas Global's Fishwala branding project, featuring strategic brand design created to elevate the fresh food experience.",
  },
  {
    path: "/works/velvet-properties",
    title: "Velvet Properties Website Design | Oglas Global",
    description:
      "Explore Oglas Global's Velvet Properties project, a refined website design created to showcase a luxury real estate brand with clarity and elegance.",
  },
  {
    path: "/works/gymkha",
    title: "Gymkha Sportswear Website Design | Oglas Global",
    description:
      "Explore Oglas Global's Gymkha project: an e-commerce experience for a modern sportswear brand focused on movement, comfort and everyday performance.",
  },
  {
    path: "/works/aspirant-wave",
    title: "Aspirant Wave Website Design | Oglas Global",
    description:
      "Explore Oglas Global's Aspirant Wave website design project for a study abroad consultancy connecting students with global education opportunities.",
  },
  {
    path: "/works/snaxx",
    title: "Snaxx Website Design Project | Oglas Global",
    description:
      "See how Oglas Global designed the Snaxx website for a vending machine sales and service brand, with a clear, user-focused digital experience.",
  },
  {
    path: "/contacts",
    title: "Contact Oglas Global | Dubai Branding Agency",
    description:
      "Contact Oglas Global, a Dubai-based branding agency, to discuss brand strategy, visual identity, web design and digital marketing for your business.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Oglas Global",
    description:
      "Read Oglas Global's privacy policy to learn what information we collect, how we use it, and how we protect your privacy.",
  },
  {
    path: "/insights",
    title: "Branding & Creative Insights in Dubai | Oglas Global",
    description:
      "Explore Oglas Global's insights on branding, brand consistency, creative design and digital experiences for businesses in Dubai and beyond.",
  },
  {
    path: "/blog/brand-consistency-matters-for-growing-businesses-in-dubai",
    title: "Why Brand Consistency Matters in Dubai | Oglas Global",
    description:
      "Learn why brand consistency matters for Dubai businesses and how aligned visuals, messaging and customer experiences build recognition and trust.",
  },
  {
    path: "/blog/website-design-cost-dubai",
    title: "Website Design Cost in Dubai: What Changes the Quote | Oglas Global",
    description:
      "Why do Dubai website quotes differ so much? See what drives the price, what should be included and what to ask before you sign.",
  },
  {
    path: "/brand-design",
    title: "Brand Design Agency in Dubai | Oglas Global",
    description:
      "Oglas Global is a brand design agency in Dubai offering brand strategy, logo design, visual identity and brand guidelines to build distinctive brands.",
  },
  {
    path: "/web-design",
    title: "Web Design Company in Dubai | Oglas Global",
    description:
      "Oglas Global is a web design company in Dubai creating responsive, user-friendly websites with clear structure, engaging visuals and interactive prototypes.",
  },
  {
    path: "/digital-marketing",
    title: "Marketing Agency in Dubai | Oglas Global",
    description:
      "Oglas Global is a marketing agency in Dubai helping businesses across the UAE with social media marketing, paid campaigns, SEO and creative content.",
  },
  {
    path: "/ux-ui-design",
    title: "UI UX Design Company in Dubai | Oglas Global",
    description:
      "Oglas Global is a UI UX design company in Dubai creating intuitive digital experiences through user research, wireframing, interface design and usability testing.",
  },
  {
    path: "/web-development",
    title: "Website Development Company in Dubai | Oglas Global",
    description:
      "Oglas is a website development company in Dubai building fast, responsive websites with CMS integration, custom functionality and reliable launch support.",
  },
];

function escapeAttribute(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`Could not replace metadata tag: ${pattern}`);
  return html.replace(pattern, replacement);
}

function withRouteMetadata(html, route) {
  const title = escapeAttribute(route.title);
  const description = escapeAttribute(route.description);
  const canonical = `${siteUrl}${route.path}`;

  let result = html;
  result = replaceTag(result, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  result = replaceTag(
    result,
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${description}" />`,
  );
  result = replaceTag(
    result,
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`,
  );
  result = replaceTag(
    result,
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${title}" />`,
  );
  result = replaceTag(
    result,
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${canonical}" />`,
  );
  result = replaceTag(
    result,
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${description}" />`,
  );
  result = replaceTag(
    result,
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${title}" />`,
  );
  result = replaceTag(
    result,
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${description}" />`,
  );

  return result.replace("</head>", "  <!-- Route-specific metadata generated at build time. -->\n  </head>");
}

function sitemapForRoutes(date) {
  const entries = routes
    .map(
      (route) => `  <url>\n    <loc>${siteUrl}${route.path}</loc>\n    <lastmod>${date}</lastmod>\n  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

const shell = await readFile(path.join(dist, "index.html"), "utf8");
const vite = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
  ssr: { noExternal: ["react-router", "react-router-dom"] },
});
const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");

for (const route of routes) {
  const body = await render(route.path);
  const prerenderedShell = shell.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  const output = withRouteMetadata(prerenderedShell, route);
  const outputPath = route.path === "/" ? path.join(dist, "index.html") : path.join(dist, route.path.slice(1), "index.html");
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, output);
}

const notFoundBody = await render("/this-page-does-not-exist");
let notFoundOutput = withRouteMetadata(
  shell.replace('<div id="root"></div>', `<div id="root">${notFoundBody}</div>`),
  {
    path: "/",
    title: "Page not found | Oglas Global",
    description: "The page you requested could not be found on the Oglas Global website.",
  },
);
notFoundOutput = notFoundOutput
  .replace(/\s*<link rel="canonical" href="[^"]*" \/>/, "")
  .replace("</head>", '    <meta name="robots" content="noindex, follow" />\n  </head>');
await writeFile(path.join(dist, "404.html"), notFoundOutput);

const buildDate = new Date().toISOString().slice(0, 10);
await writeFile(path.join(dist, "sitemap.xml"), sitemapForRoutes(buildDate));

await vite.close();

console.log(`Generated ${routes.length} prerendered route pages, a 404 page and a dated sitemap.`);
