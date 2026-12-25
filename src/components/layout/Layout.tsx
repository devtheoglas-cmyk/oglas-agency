import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router";
import { getSmoothScroll, initializeSmoothScroll } from "../../lib/smoothScroll";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { services } from "../../data/services";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { SkipLink } from "./SkipLink";
import { StructuredData } from "../seo/StructuredData";

const TITLES: Readonly<Record<string, string>> = {
  "/": "Branding Agency in Dubai | Oglas Global",
  "/about": "About Oglas Global | Dubai Branding Agency",
  "/works": "Branding & Creative Portfolio in Dubai | Oglas Global",
  "/works/fishwala": "Fishwala Branding Case Study | Oglas Global",
  "/works/velvet-properties": "Velvet Properties Website Design | Oglas Global",
  "/works/gymkha": "Gymkha Sportswear Website Design | Oglas Global",
  "/works/aspirant-wave": "Aspirant Wave Website Design | Oglas Global",
  "/works/snaxx": "Snaxx Website Design Project | Oglas Global",
  "/contacts": "Contact Oglas Global | Dubai Branding Agency",
  "/privacy": "Privacy Policy | Oglas Global",
  "/insights": "Branding & Creative Insights in Dubai | Oglas Global",
  "/blog/brand-consistency-matters-for-growing-businesses-in-dubai":
    "Why Brand Consistency Matters in Dubai | Oglas Global",
  "/blog/website-design-cost-dubai":
    "Website Design Cost in Dubai: What Changes the Quote | Oglas Global",
};

const DESCRIPTIONS: Readonly<Record<string, string>> = {
  "/":
    "Oglas Global is a branding agency in Dubai offering brand strategy, visual identity, web design, digital marketing, UX/UI design and web development.",
  "/about":
    "Learn about Oglas Global, a Dubai-based branding agency, our story, services, process, selected work, clients, leadership and creative team.",
  "/works":
    "Explore Oglas Global's creative portfolio in Dubai, showcasing branding, web design, apps and social media projects created for growing brands.",
  "/works/fishwala":
    "Explore Oglas Global's Fishwala branding project, featuring strategic brand design created to elevate the fresh food experience.",
  "/works/velvet-properties":
    "Explore Oglas Global's Velvet Properties project, a refined website design created to showcase a luxury real estate brand with clarity and elegance.",
  "/works/gymkha":
    "Explore Oglas Global's Gymkha project: an e-commerce experience for a modern sportswear brand focused on movement, comfort and everyday performance.",
  "/works/aspirant-wave":
    "Explore Oglas Global's Aspirant Wave website design project for a study abroad consultancy connecting students with global education opportunities.",
  "/works/snaxx":
    "See how Oglas Global designed the Snaxx website for a vending machine sales and service brand, with a clear, user-focused digital experience.",
  "/contacts":
    "Contact Oglas Global, a Dubai-based branding agency, to discuss brand strategy, visual identity, web design and digital marketing for your business.",
  "/privacy":
    "Read Oglas Global's privacy policy to learn what information we collect, how we use it, and how we protect your privacy.",
  "/insights":
    "Explore Oglas Global's insights on branding, brand consistency, creative design and digital experiences for businesses in Dubai and beyond.",
  "/blog/brand-consistency-matters-for-growing-businesses-in-dubai":
    "Learn why brand consistency matters for Dubai businesses and how aligned visuals, messaging and customer experiences build recognition and trust.",
  "/blog/website-design-cost-dubai":
    "Why do Dubai website quotes differ so much? See what drives the price, what should be included and what to ask before you sign.",
};

function scrollToHashTarget(target: HTMLElement): void {
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 96);
  const lenis = getSmoothScroll();
  if (lenis) {
    lenis.scrollTo(top, { immediate: true });
  } else {
    window.scrollTo({ top, behavior: "auto" });
  }
}

function titleForPath(pathname: string): string {
  const serviceId = pathname.match(/^\/([^/]+)$/)?.[1];
  const service = services.find((item) => item.id === serviceId);
  if (service) return service.seoTitle ?? `${service.title} Services in Dubai | Oglas Global`;
  return TITLES[pathname] ?? "Page not found — The Oglas Agency";
}

function descriptionForPath(pathname: string): string | undefined {
  const serviceId = pathname.match(/^\/([^/]+)$/)?.[1];
  const service = services.find((item) => item.id === serviceId);
  return service?.metaDescription ?? service?.description[0] ?? DESCRIPTIONS[pathname];
}

export function Layout() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const reducedMotion = useReducedMotion();
  const scrollPositions = useRef(new Map<string, number>());
  const firstRoute = useRef(true);

  useEffect(() => initializeSmoothScroll(), [reducedMotion]);

  useEffect(() => {
    if (location.pathname !== "/" || location.hash !== "#services") return;

    let cancelled = false;
    const scrollToServices = (): void => {
      if (cancelled) return;
      const target = document.getElementById("services");
      if (!target) return;
      scrollToHashTarget(target);
    };

    const frames = window.requestAnimationFrame(() => {
      scrollToServices();
      window.setTimeout(scrollToServices, 250);
      window.setTimeout(scrollToServices, 900);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frames);
    };
  }, [location.hash, location.pathname]);

  useEffect(() => {
    const title = titleForPath(location.pathname);
    document.title = title;
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute("content", title);

    const canonicalUrl = `https://www.oglasglobal.com${
      location.pathname === "/" ? "" : location.pathname.replace(/\/$/, "")
    }`;
    const canonicalLinks = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'));
    let canonical = canonicalLinks[0];
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonicalLinks.slice(1).forEach((duplicate) => duplicate.remove());
    canonical.href = canonicalUrl;
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);

    const description = descriptionForPath(location.pathname);
    if (description) {
      document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute("content", description);
      document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute("content", description);
      document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute("content", description);
    }
  }, [location.pathname]);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    const routeKey = location.key;
    const hashTarget = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    const destination = navigationType === "POP" ? (scrollPositions.current.get(routeKey) ?? 0) : 0;
    const frame = window.requestAnimationFrame(() => {
      const lenis = getSmoothScroll();
      if (hashTarget && lenis) {
        scrollToHashTarget(hashTarget);
      } else if (hashTarget) {
        scrollToHashTarget(hashTarget);
      } else if (lenis) {
        lenis.scrollTo(destination, { immediate: true });
      } else {
        window.scrollTo({ top: destination, behavior: "auto" });
      }

      if (!firstRoute.current) {
        document.querySelector<HTMLElement>("#main")?.focus({ preventScroll: true });
      }
      firstRoute.current = false;
    });

    return () => {
      window.cancelAnimationFrame(frame);
      scrollPositions.current.set(routeKey, window.scrollY);
    };
  }, [location.hash, location.key, navigationType]);

  useEffect(() => {
    let cancelled = false;

    const refreshAfterLayoutSettles = async (): Promise<void> => {
      await document.fonts.ready;
      const images = Array.from(document.querySelectorAll<HTMLImageElement>("#main img"));
      await Promise.allSettled(
        images.map((image) => (image.complete ? Promise.resolve() : image.decode())),
      );

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (!cancelled) ScrollTrigger.refresh();
          if (!cancelled && location.hash) {
            const hashTarget = document.getElementById(location.hash.slice(1));
            if (hashTarget) {
              scrollToHashTarget(hashTarget);
            }
          }
        });
      });
    };

    void refreshAfterLayoutSettles();
    return () => {
      cancelled = true;
    };
  }, [location.hash, location.pathname]);

  return (
    <div className="min-h-screen bg-dark">
      <StructuredData />
      <SkipLink />
      <SiteHeader />
      <main className="outline-none" id="main" tabIndex={-1}>
        <Suspense
          fallback={
            <div className="grid min-h-screen place-items-center bg-dark text-sm text-white" role="status">
              Loading…
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
