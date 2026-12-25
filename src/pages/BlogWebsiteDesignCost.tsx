import { Link } from "react-router";
import { BgImage } from "../components/ui/BgImage";
import { useReveal } from "../lib/useReveal";

const SHELL = "mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-0";

function ArticleSection({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <section className="border-t border-black/15 pt-12 lg:pt-16">
      <h2 className="max-w-[22ch] font-display text-[clamp(2rem,4vw,4.25rem)] leading-[0.92] font-extrabold tracking-[-0.04em] uppercase">
        {title}
      </h2>
      <div className="mt-8 grid max-w-[72ch] gap-6 font-body text-base leading-[1.75] text-black/75 lg:mt-10 lg:text-lg">
        {children}
      </div>
    </section>
  );
}

export default function BlogWebsiteDesignCost() {
  const pageRef = useReveal<HTMLDivElement>();

  return (
    <article className="bg-off-white text-black" ref={pageRef}>
      <header className="bg-dark text-white">
        <div className="mx-auto grid max-w-[1760px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 lg:px-[4.15vw] lg:py-28">
          <div className="flex flex-col justify-end" data-reveal>
            <Link className="mb-12 w-fit font-body text-sm font-semibold tracking-[0.1em] text-lime uppercase underline-offset-4 hover:underline" to="/web-design">
              Web Design
            </Link>
            <h1 className="max-w-[12ch] font-display text-[clamp(3rem,6.2vw,7rem)] leading-[0.86] font-extrabold tracking-[-0.05em] uppercase">
              Website Design in Dubai: Why Quotes Differ and What You Should Get
            </h1>
          </div>
          <figure data-reveal>
            <div className="relative w-full overflow-hidden bg-dark" style={{ aspectRatio: "1600 / 1067" }}>
              <BgImage
                alt="Website design cost in Dubai showing basic, business and custom website pricing with a Dubai skyline and website development checklist."
                className="size-full"
                fetchPriority="high"
                fill
                fit="contain"
                height={1067}
                loading="eager"
                src="/assets/blog/website-design-cost-dubai.jpeg"
                width={1600}
              />
            </div>
            <figcaption className="mt-3 font-body text-sm text-white/65">
              Website design costs in Dubai vary based on design, development and project scope.
            </figcaption>
          </figure>
        </div>
      </header>

      <div className={`${SHELL} py-16 lg:py-28`}>
        <div className="grid gap-16 lg:gap-24">
          <ArticleSection title="Introduction">
            <p>You request three quotations for a business website. One agency offers AED 4,000, another quotes AED 12,000, and a third proposes AED 30,000. Each says it can build the website you need. What explains the difference?</p>
            <p>Usually, the quotations do not cover the same work. One may include a ready-made theme and a few basic pages. Another may include discovery, sitemap planning, custom page designs, responsive layouts, development, integrations and testing. The price reflects the amount and complexity of work, not simply the number of pages.</p>
            <p>Understanding website design cost in Dubai means looking beyond the headline figure. You need to know what the agency will plan, design and build, what you receive at handover, and which costs may arise after launch.</p>
            <p>This guide explains how to compare quotations, which deliverables to expect and what to ask before choosing a web design company in Dubai.</p>
          </ArticleSection>

          <ArticleSection title="Quick answer: How much does a website cost in Dubai?">
            <p>There is no single price for every business website. One published Dubai agency guide lists AED 1,500 - 6,000 for a basic business website and AED 18,000 - 50,000+ for a corporate or custom website. These are indicative figures from one provider, not fixed market rates or Oglas Global prices. Your quote depends on page layouts, content, functionality, languages, integrations and support.</p>
            <p>Before comparing prices, check whether each proposal includes:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Sitemap and page structure</li>
              <li>Wireframes and visual design</li>
              <li>Desktop and mobile layouts</li>
              <li>Clickable prototype, where required</li>
              <li>Website development and CMS setup</li>
              <li>Forms, integrations, testing and launch</li>
              <li>Ownership details and post-launch support</li>
            </ul>
          </ArticleSection>

          <ArticleSection title="1. Why two quotes for a business website can be far apart">
            <p>A request such as “five-page company website” sounds specific, but leaves important questions open. Does the site need five simple pages using one layout, or five individually designed pages? Will you supply the final copy and images? Does it need a CMS, booking tool, multilingual content or CRM connection?</p>
            <p>Agencies make different assumptions when these details are missing. One may quote only design, while another includes development and launch. One may use a template; another may create a visual system around your brand. Review rounds and approval stages also affect the time required.</p>
            <p>Ask each agency to list what is included, what is excluded and what counts as additional work. A clear scope is more useful than a low price.</p>
          </ArticleSection>

          <ArticleSection title="2. What are you paying for?">
            <p>A website project moves through connected stages. Your proposal should explain which are included and what you will review or receive at each one.</p>
            <div className="grid gap-8">
              <div>
                <h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">Sitemap and wireframes</h3>
                <p className="mt-3">A sitemap maps the pages and how they connect. Wireframes show the structure of key pages, including headings, navigation and calls to action. They can reveal gaps before development.</p>
              </div>
              <div>
                <h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">Visual design and UX/UI</h3>
                <p className="mt-3">Visual design establishes typography, colours, imagery and page components. User experience (UX) considers how easily visitors complete tasks; user interface (UI) shapes the screens and controls they use. Review the agency’s <Link className="font-semibold text-black underline underline-offset-4" to="/ux-ui-design">UX and UI design</Link> approach when assessing this part of a proposal.</p>
              </div>
              <div>
                <h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">Responsive layouts and prototype</h3>
                <p className="mt-3">Your website should work across desktop, tablet and mobile screens. Google explains the importance of mobile content for search in its <a className="font-semibold text-black underline underline-offset-4" href="https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing" rel="noopener noreferrer" target="_blank">mobile-first indexing guidance</a>.</p>
                <p className="mt-3">A clickable prototype lets you review key journeys before development.</p>
              </div>
              <div>
                <h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">Website development and testing</h3>
                <p className="mt-3">Development turns approved designs into a working website. It may include front-end development, CMS setup, forms, integrations, performance checks and launch. Review the scope of <Link className="font-semibold text-black underline underline-offset-4" to="/web-development">website development</Link>, then confirm whether implementation is included in the design quote and what access or training you receive at handover.</p>
              </div>
            </div>
          </ArticleSection>

          <ArticleSection title="3. What changes the website design price in Dubai?">
            <p>Several choices influence the final quotation.</p>
            <p><strong>Page count and unique layouts:</strong> More pages can mean more design and testing, but unique layouts matter too. Ask how many templates are included and what additional pages will cost.</p>
            <p><strong>Template or custom design:</strong> When weighing a custom website vs template, consider the work your business needs. A template adapts an existing theme and may suit simple requirements. A custom site offers more control but generally takes more design and development time. Choose according to your needs; custom is not always better.</p>
            <p><strong>E-commerce:</strong> Online stores may need product catalogues, filters, carts, checkout, payment gateways, shipping and order management. Product volume and sales complexity affect scope.</p>
            <p><strong>Languages:</strong> English and Arabic websites need more than translated text. Arabic pages may need right-to-left layouts and extra testing. Confirm who supplies and checks translations.</p>
            <p><strong>Integrations:</strong> CRM, booking, payment, WhatsApp, email and analytics integrations can add configuration or custom development. Ask what each connection will do.</p>
            <p><strong>Content and SEO:</strong> Copywriting, photography, translation and content migration may cost extra. Clarify whether basic technical SEO metadata, headings and clean URLs are included. Keyword research and ongoing SEO are usually separate scopes.</p>
          </ArticleSection>

          <ArticleSection title="4. Website design budget: understand the scope levels">
            <p>Start with the type of website you need. When comparing web design packages in Dubai, check the included deliverables rather than relying on package names. The table below describes common scope levels; it is not an Oglas Global rate card.</p>
            <figure>
              <BgImage
                alt="Website design project scope table comparing basic business, growth-ready SME, corporate or custom, and e-commerce websites."
                aspectRatio="624 / 308"
                className="w-full overflow-hidden border border-black/10 bg-white"
                src="/assets/blog/website-design-cost-scope.png"
              />
            </figure>
            <p>For a broad price reference, the <a className="font-semibold text-black underline underline-offset-4" href="https://www.element8.ae/blogs/website-design-cost-dubai" rel="noopener noreferrer" target="_blank">Element8 guide to website design cost in Dubai</a> lists AED 1,500 - 6,000 for a basic website and AED 18,000 - 50,000+ for a corporate or custom website. Treat these as one provider’s examples, not guaranteed prices.</p>
            <p>Oglas Global does not publish a universal price list for these project levels. The appropriate scope and fee depend on your pages, design requirements, functionality and delivery expectations. Review the <Link className="font-semibold text-black underline underline-offset-4" to="/web-design">web design services in Dubai</Link> to understand the planning and design deliverables, then confirm whether implementation is included or separately scoped.</p>
          </ArticleSection>

          <ArticleSection title="5. Extra and hidden website costs to confirm before you sign">
            <p>The build price may not cover every ownership cost. Ask about:</p>
            <ul className="list-disc space-y-3 pl-6">
              <li><strong>Domain:</strong> Is registration included? Whose account will own it, and who will renew it?</li>
              <li><strong>Hosting:</strong> Is hosting included for the first year? What is the renewal fee, and what limits apply?</li>
              <li><strong>SSL and security:</strong> Who installs and renews the SSL certificate? Are backups or security monitoring included?</li>
              <li><strong>Revisions:</strong> How many design and content review rounds are included? How are new requirements or late changes priced?</li>
              <li><strong>Content and licences:</strong> Are copywriting, photography, stock images and paid fonts included? Who owns the supplied assets?</li>
              <li><strong>Maintenance:</strong> Does support cover updates, backups, bug fixes, security checks and content changes, or only urgent issues?</li>
            </ul>
            <p>Website maintenance cost depends on the support level. Get tasks, response times and renewal terms in writing.</p>
          </ArticleSection>

          <ArticleSection title="6. What can a cheap website cost you later?">
            <p>A low-cost website is not automatically a poor choice. The risk is accepting a low quote without checking what it leaves out.</p>
            <p>A site may make services hard to find, forms difficult to use on mobile, or content hard to update. Missing integrations can also leave enquiries disconnected from your sales process.</p>
            <p>These problems reduce the value of marketing spend. Later, adding pages or features to a site not planned for growth may require extra development or a rebuild.</p>
            <p>Do not simply choose the most expensive proposal. Define current and likely future needs, then pay for a scope that supports them without unnecessary features.</p>
          </ArticleSection>

          <ArticleSection title="7. Checklist for comparing website design quotes">
            <p>Ask every agency to answer the same questions:</p>
            <figure>
              <BgImage
                alt="Website design quote checklist covering structure, design, UX and UI, development, functionality, content, SEO, testing, ownership, changes, launch and support."
                aspectRatio="624 / 450"
                className="w-full overflow-hidden border border-black/10 bg-white"
                src="/assets/blog/website-design-cost-checklist.png"
              />
            </figure>
            <p>Review relevant examples for navigation, page clarity and mobile layouts—not just visual style. You can <Link className="font-semibold text-black underline underline-offset-4" to="/works">see our website projects</Link> to review examples of Oglas Global’s work.</p>
          </ArticleSection>

          <ArticleSection title="FAQs">
            <div className="grid gap-8">
              <div><h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">How much does a website cost in Dubai?</h3><p className="mt-3">One Dubai agency guide lists AED 1,500 - 6,000 for a basic site and AED 18,000 - 50,000+ for a corporate or custom site. These are indicative examples, not fixed rates; your quote depends on scope and functionality.</p></div>
              <div><h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">Why do website design quotes in Dubai vary?</h3><p className="mt-3">Quotes vary because the included planning, design and development differ. Compare deliverables, exclusions and support terms not just totals.</p></div>
              <div><h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">What should a professional website design quote include?</h3><p className="mt-3">It should list pages, design deliverables, development responsibilities, testing, launch, revisions and handover. It should identify extra costs such as hosting, content and maintenance.</p></div>
              <div><h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">What affects a corporate website design price in Dubai?</h3><p className="mt-3">A corporate website design price in Dubai rises with custom templates, languages, integrations, content migration and testing. Ask agencies to itemise these requirements.</p></div>
              <div><h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">Is a custom website better than a template website?</h3><p className="mt-3">Not always. A template suits straightforward needs; custom design helps when specific user journeys or functionality cannot be handled well by a theme. Choose based on scope.</p></div>
              <div><h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">How much does website redesign cost in Dubai?</h3><p className="mt-3">It depends on the work required. A visual refresh is usually simpler than changing navigation, CMS, integrations or migrating content. Ask for essential and optional work to be priced separately.</p></div>
              <div><h3 className="font-body text-xl font-bold tracking-[-0.02em] text-black">Is hosting and maintenance included in website design packages?</h3><p className="mt-3">Not automatically. Confirm renewals, backups, security and software updates, technical support and the cost of future changes before signing.</p></div>
            </div>
          </ArticleSection>

          <ArticleSection title="Final thoughts: compare the work, not just the price">
            <p>Your website represents your business and gives potential customers a way to contact you. The right investment matches your goals and clearly defines what will be delivered.</p>
            <p>Agree on pages and functionality, compare agencies against the same checklist, and confirm ownership, ongoing costs and support.</p>
            <p>If you are planning a new website or a redesign, <Link className="font-semibold text-black underline underline-offset-4" to="/contacts">get a scoped quote</Link> from Oglas Global. Share your goals, existing website and required functionality so the proposed scope matches the work your business actually needs.</p>
          </ArticleSection>
        </div>
      </div>
    </article>
  );
}
