import { useLocation } from "react-router";

const siteUrl = "https://www.oglasglobal.com";
const blogPath = "/blog/brand-consistency-matters-for-growing-businesses-in-dubai";
const websiteDesignCostPath = "/blog/website-design-cost-dubai";

const organization = {
  "@type": "Organization",
  name: "Oglas Global",
  url: `${siteUrl}/`,
  logo: `${siteUrl}/favicon-512x512.png`,
  foundingDate: "2019",
  founder: [
    { "@type": "Person", name: "Abi Roshan" },
    { "@type": "Person", name: "Faheem Razi" },
  ],
  email: "bd@oglasglobal.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  sameAs: [
    "https://www.linkedin.com/company/ogc-it/",
    "https://www.instagram.com/oglas.global/",
  ],
};

function labelForPath(pathname: string): string {
  if (pathname === "/") return "Home";
  if (pathname === "/about") return "About Oglas Global";
  if (pathname === "/works") return "Our Work";
  if (pathname === "/contacts") return "Contact Oglas Global";
  if (pathname === "/privacy") return "Privacy Policy";
  if (pathname === "/insights") return "Insights";
  if (pathname === "/brand-design") return "Brand Design";
  if (pathname === "/web-design") return "Web Design";
  if (pathname === "/digital-marketing") return "Digital Marketing";
  if (pathname === "/ux-ui-design") return "UX/UI Design";
  if (pathname === "/web-development") return "Web Development";
  if (pathname.startsWith("/works/")) return pathname.split("/").at(-1)?.replaceAll("-", " ") ?? "Case Study";
  if (pathname === blogPath) return "Why Brand Consistency Matters in Dubai";
  if (pathname === websiteDesignCostPath) return "Website Design Cost in Dubai";
  return "Page";
}

function breadcrumbs(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  const items = [{ name: "Home", item: `${siteUrl}/` }];

  if (parts.length > 0) {
    items.push({ name: labelForPath(pathname), item: `${siteUrl}${pathname}` });
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

function isKnownPath(pathname: string): boolean {
  return [
    "/",
    "/about",
    "/works",
    "/contacts",
    "/privacy",
    "/insights",
    "/brand-design",
    "/web-design",
    "/digital-marketing",
    "/ux-ui-design",
    "/web-development",
    "/works/fishwala",
    "/works/velvet-properties",
    "/works/gymkha",
    "/works/aspirant-wave",
    "/works/snaxx",
    blogPath,
    websiteDesignCostPath,
  ].includes(pathname);
}

export function StructuredData() {
  const { pathname } = useLocation();
  if (!isKnownPath(pathname)) return null;
  const canonical = `${siteUrl}${pathname === "/" ? "" : pathname.replace(/\/$/, "")}`;
  const schemas: Record<string, unknown>[] =
    pathname === "/"
      ? [
          { "@context": "https://schema.org", ...organization },
        ]
      : [breadcrumbs(pathname)];

  if (pathname === blogPath) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Why Brand Consistency Matters for Growing Businesses in Dubai",
      description:
        "Learn why brand consistency matters for Dubai businesses and how aligned visuals, messaging and customer experiences build recognition and trust.",
      image: `${siteUrl}/assets/blog/brand-consistency-drives-growth.jpeg`,
      author: { "@type": "Organization", name: "Oglas Global", url: `${siteUrl}/` },
      publisher: organization,
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    });
  }

  if (pathname === websiteDesignCostPath) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Website Design Cost in Dubai: Why Quotes Differ and What You Should Get",
      description:
        "Why do Dubai website quotes differ so much? See what drives the price, what should be included and what to ask before you sign.",
      image: `${siteUrl}/assets/blog/website-design-cost-dubai.jpeg`,
      author: { "@type": "Organization", name: "Oglas Global", url: `${siteUrl}/` },
      publisher: organization,
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.length === 1 ? schemas[0] : schemas) }}
    />
  );
}
