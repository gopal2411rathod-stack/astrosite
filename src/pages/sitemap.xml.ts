import { industryPages, servicePages, solutionPages } from "../data/catalog";
import { blogPosts } from "../data/blog";
import { retail360Base, retailPageHref, retailPages } from "../data/retail360";
export const prerender = true;
const pages = [
  "/",
  "/about-us/",
  "/services/",
  "/services/odoo/",
  ...servicePages.map((p) => "/services/" + p.slug + "/"),
  "/solutions/",
  ...solutionPages
    .filter(
      (p) =>
        !["hegrix-retail360", "real-estate-software-solutions"].includes(
          p.slug,
        ),
    )
    .map((p) => "/solutions/" + p.slug + "/"),
  retail360Base,
  ...retailPages.map(({ slug }) => retailPageHref(slug)),
  "/real-estate-software-solutions/",
  "/industries/",
  ...industryPages.map((p) => "/industries/" + p.slug + "/"),
  "/portfolio/",
  "/case-studies/",
  "/blog/",
  ...blogPosts.map((p) => "/blog/" + p.slug + "/"),
  "/careers/",
  "/contact-us/",
  "/faq/",
  "/privacy-policy/",
  "/terms-and-conditions/",
];
export function GET() {
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      [...new Set(pages)]
        .map((p) => "  <url><loc>https://hegrix.com" + p + "</loc></url>")
        .join("\n") +
      "\n</urlset>",
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
