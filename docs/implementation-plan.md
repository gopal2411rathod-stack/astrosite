# Hegrix implementation plan

## Audit and scope
The existing project uses Astro 7, TypeScript, native Astro components, Vercel server rendering, statically generated catalog routes, and a Supabase REST lead endpoint. No React or Tailwind migration is needed. The initial working tree was clean. `source-audit.json` records all 55 source files, headings, links, form and script counts, and questionable claims before edits.

The public homepage was inspected at https://hegrix.com/ on 4 November 2026 and matches the local content. Problems include unsupported certifications, company history, metrics, representative testimonials, fake operational status, repeated CSS, overwhelming navigation, generic catalog copy, duplicate product URLs, unsupported article statistics, oversized PNG images, an excessively long form, and raw backend errors exposed to visitors. Existing phone and email are published on the live site. No client proof, calendar URL or verified named authors were supplied.

## Implementation sequence
1. Preserve Astro, Vercel, catalog slugs, article content and the Supabase storage contract.
2. Use the supplied Hegrix logo and its #0075CD blue, deep navy #081D30, white, muted slate and restrained teal. Use system typography to remove external font loading.
3. Build shared navigation, footer, icon, CTA, FAQ, catalog and detail components. Use native HTML interactions, accessible focus states and reduced-motion support.
4. Rebuild the homepage with a software workflow illustration, capability links, business challenges, industry links, clearly labeled illustrative solution work, delivery process, actual article links and concise FAQ.
5. Redesign all service, industry, solution, product, about, portfolio, case-study, blog, contact, career, FAQ and legal routes. Preserve meaningful capability content; remove unsupported outcome claims and artificial testimonials.
6. Centralize canonical, Open Graph, WebSite, Organization, WebPage and breadcrumb metadata. Add relevant Service, Article and visible FAQ markup. Retain existing Search Console verification. Keep canonical product URLs and redirect aliases. Exclude errors and aliases from the sitemap.
7. Shorten inquiry forms; validate on client and server; preserve Supabase; add honeypot, origin and size checks, optional Turnstile verification, generic errors and optional authenticated CRM delivery.
8. Provide consent-based GA4, GTM and Clarity configuration without IDs; track inquiry and contact events without personal information.
9. Build and run a route crawler for metadata, schemas, internal URLs, anchors, images and form validation. Inspect responsive pages in the available browser. Record limits and remaining configuration in the final report.

## Search intent
Odoo development → /services/odoo-development/; implementation → /services/odoo-implementation-services/; customization → /services/odoo-customization-services/; AI development → /services/ai-automation/; process automation → /solutions/ai-business-automation/; enterprise software → /services/custom-software-development/; cloud → /services/cloud-devops/; eCommerce → /services/ecommerce-development/. Specialized catalog URLs retain narrower keyword intent.

## Delivery boundary
Work directly in this checkout. Do not change the production domain, create unrelated hosting, invent trust evidence or submit test enquiries to a real lead database. Production delivery and external analytics validation require the owner's deployment configuration.
