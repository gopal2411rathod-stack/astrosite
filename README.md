# Hegrix

Astro 7 website for Hegrix, retaining the Vercel adapter and Supabase lead storage. Marketing pages are prerendered; the lead endpoint, canonical redirects and error handling run on the server. No client UI framework is required.

## Development

Use Node 22.12+ and `npm ci`.

```powershell
npm run dev -- --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

The default local URL is http://localhost:4321/. The server uses `.env`; keep secrets out of source control.

## Verification

```powershell
npm run check
npm test
npm run test:routes
npm run build
node scripts/verify-build.mjs
```

The route check requires the background dev server. Set `QA_BASE_URL` for a different local/staging origin. It checks all sitemap URLs, internal links, metadata, headings, JSON-LD syntax and expected entities, image attributes, redirects, robots and 404 behavior. It writes `docs/route-qa.json`. Lead tests mock every external request; they create no real database records.

`verify-build.mjs` checks built HTML, redirect dispatch and private credential leakage into public artifacts. Audit output and the full implementation report are in `docs/`.

## Content and design

- `src/pages/` preserves established URLs.
- `src/data/catalog.ts` defines service, solution and industry slugs and descriptions.
- `src/data/serviceFocus.ts` provides implementation concerns for each service.
- `src/data/delivery.ts` supplies shared delivery capabilities and solution features.
- `src/data/industryDetails.ts` retains the existing industry content.
- `src/data/blog.ts` retains the six article bodies and original publication dates. Verify editorial ownership before adding named author profiles.
- `src/layouts/Layout.astro` owns metadata, the Organization/WebSite/WebPage graph and breadcrumbs.
- `src/components/` contains shared navigation, footer, FAQs, CTAs and page templates.
- `src/styles/global.css` contains the design tokens, layouts, responsive rules and reduced-motion support.

Publish only documented customer work, approved testimonials and verifiable credentials. Current solution screenshots and work scenarios are explicitly illustrative. Do not relabel them as customer projects.

## Lead storage and optional services

Copy the variable names from `.env.example` into your deployment configuration. Existing local credentials were preserved. Never put a service-role credential in a `PUBLIC_` variable.

| Variables | Behavior |
| --- | --- |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Required server-only storage using `public.leads`; use `supabase-leads.sql` on a new project. Row-level security remains enabled. The API uses the service-role key only on the server. |
| `PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Optional CAPTCHA; configure both together and register the actual production/staging hostnames. A partial configuration fails closed. Honeypot and request checks work without these keys. Use provider verification and hosting rate limits for additional production abuse protection. |
| `PUBLIC_CALENDAR_URL` | Optional HTTPS booking link. Hidden when unset; validate the destination yourself before configuring. |
| `PUBLIC_GA4_ID` or `PUBLIC_GTM_ID` | Optional analytics, loaded only after consent. GTM takes precedence; configure GA4 within GTM when using both to prevent duplicates. |
| `PUBLIC_CLARITY_ID` | Optional consent-based Clarity integration. Review masking settings before enabling session recordings. |
| `CRM_LEAD_WEBHOOK_URL`, `CRM_LEAD_WEBHOOK_TOKEN` | Optional authenticated HTTPS lead delivery after successful storage. CRM errors do not negate a saved lead. No automatic retry queue is provided; reconcile failed delivery from Supabase and server logs. |

PUBLIC variables are build-time configuration: rebuild after changing them. Server secrets must be available to the Astro/Vercel build or server environment used for deployment. Verify an authorized test inquiry on staging before release. The form accepts JSON and native URL-encoded submissions, so it works without JavaScript when CAPTCHA is disabled. A successful response means Supabase accepted the insert; it does not imply email delivery.

Conversion events: `consultation_click`, `generate_lead`, `email_click`, `phone_click`, `whatsapp_click`, and `calendar_click`. Events contain the current pathname and generic method only, not form content. Service conversion attribution uses `page_path` in analytics and the stored source path/service in the lead. A calendar click is not a completed booking; connect your calendar provider's completion event/webhook separately. GA4/Clarity and GTM tags require owner configuration and staging validation.

Keep the existing Google Search Console verification unless the property owner provides a replacement. Submit `https://hegrix.com/sitemap.xml` after deployment and inspect representative URLs. Schema is structurally tested locally; use Google's Rich Results Test and Schema.org Validator on the deployed site for external validation. No ranking, rich-result or AI-citation outcome is guaranteed.

## Deployment

Run `npm run build`; deploy using the existing Vercel project. `astro.config.mjs` is the single config source, re-exported by `astro.build.config.mjs`. The adapter generates `.vercel/output/`, including immutable caching for fingerprinted `_astro` assets. `vercel.json` adds basic response headers. Two server-rendered product aliases preserve old URLs. The SEO service now has its own dedicated page. No production deployment or DNS change was performed by this redesign.

Four moderate npm audit findings remain in Vercel's `glob`/`minimatch` build-tool chain. The available npm auto-fix proposes a breaking adapter downgrade. Compatible Astro/adapter updates and a path-to-regexp 6.x override removed critical/high findings. Reassess this override when upgrading the adapter. Do not run `npm audit fix --force` without compatibility review.

## Complete service navigation

The service directory, mega menu and Odoo hub share `src/data/navigation.ts`. Every service needs a catalog entry, focused content and exactly one navigation subcategory. Eight additional Odoo services are defined in `src/data/odooServices.ts`; the hub at `/services/odoo/` lists all 22 Odoo services.

Run `npm run test:services` against the background server to check dedicated pages, navigation, directory and sitemap coverage. `npm test` checks taxonomy completeness and retention of the original service URLs. See `docs/navigation-completeness.md` for the full follow-up audit and page list.
