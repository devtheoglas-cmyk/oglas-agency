export const featuredInsight = {
  category: "Brand Design",
  href: "/blog/brand-consistency-matters-for-growing-businesses-in-dubai",
  image: "/assets/blog/brand-consistency-drives-growth.jpeg",
  title: "Why Brand Consistency Matters for Growing Businesses in Dubai",
  excerpt:
    "Dubai customers may encounter a business through search, social media, a website, an advert, a proposal or a face-to-face conversation. Each interaction shapes their impression. Conflicting design, messages or tone can make the brand feel disconnected.",
} as const;

export const websiteDesignCostInsight = {
  category: "Web Design",
  href: "/blog/website-design-cost-dubai",
  image: "/assets/blog/website-design-cost-dubai.jpeg",
  title: "Website Design Cost in Dubai: Why Quotes Differ and What You Should Get",
  excerpt:
    "Why do Dubai website quotes differ so much? See what drives the price, what should be included and what to ask before you sign.",
} as const;

export const insights = [featuredInsight, websiteDesignCostInsight] as const;
