import fs from "node:fs";
import { parse } from "parse5";
const base = process.env.QA_BASE_URL || "http://localhost:4321";
const errors = [],
  warnings = [],
  results = [],
  cache = new Map();
async function get(url) {
  if (!cache.has(url))
    cache.set(
      url,
      fetch(url, { redirect: "manual" }).then(async (r) => ({
        status: r.status,
        headers: r.headers,
        body: await r.text(),
      })),
    );
  return cache.get(url);
}
const attrs = (n) =>
  Object.fromEntries((n.attrs || []).map((a) => [a.name, a.value]));
const walk = (n) => [n, ...(n.childNodes || []).flatMap(walk)];
const content = (n) =>
  (n.childNodes || []).map((c) => c.value || content(c)).join("");
const sitemap = await get(base + "/sitemap.xml");
const paths = [
  ...sitemap.body.matchAll(/<loc>https:\/\/hegrix\.com([^<]*)<\/loc>/g),
].map((m) => m[1]);
if (sitemap.status !== 200 || !paths.length)
  throw new Error("Sitemap unavailable");
const seenTitle = new Map(),
  seenDescription = new Map();
for (let i = 0; i < paths.length; i += 5) {
  await Promise.all(
    paths.slice(i, i + 5).map(async (path) => {
      const response = await get(base + path);
      if (response.status !== 200) {
        errors.push(path + ": status " + response.status);
        return;
      }
      const nodes = walk(parse(response.body));
      const find = (tag, fn = () => true) =>
        nodes.filter((n) => n.tagName === tag && fn(attrs(n)));
      const h1 = find("h1");
      if (h1.length !== 1)
        errors.push(path + ": expected one H1, got " + h1.length);
      const title = content(find("title")[0] || {});
      if (!title) errors.push(path + ": missing title");
      if (seenTitle.has(title))
        errors.push(path + ": duplicate title " + seenTitle.get(title));
      seenTitle.set(title, path);
      const desc = attrs(
        find("meta", (a) => a.name === "description")[0] || {},
      ).content;
      if (!desc) errors.push(path + ": missing description");
      if (seenDescription.has(desc))
        errors.push(
          path + ": duplicate description " + seenDescription.get(desc),
        );
      seenDescription.set(desc, path);
      if (desc && desc.length > 170)
        warnings.push(path + ": long description " + desc.length);
      const canonical = attrs(
        find("link", (a) => a.rel === "canonical")[0] || {},
      ).href;
      if (canonical !== "https://hegrix.com" + path)
        errors.push(path + ": canonical mismatch " + canonical);
      const robots =
        attrs(find("meta", (a) => a.name === "robots")[0] || {}).content || "";
      if (robots.includes("noindex"))
        errors.push(path + ": sitemap includes noindex");
      for (const property of [
        "og:title",
        "og:description",
        "og:image",
        "og:url",
      ])
        if (!find("meta", (a) => a.property === property).length)
          errors.push(path + ": missing " + property);
      const scripts = find("script", (a) => a.type === "application/ld+json");
      let graph = [];
      for (const script of scripts) {
        try {
          const s = JSON.parse(content(script));
          if (s["@context"] !== "https://schema.org")
            errors.push(path + ": invalid schema context");
          graph.push(...(s["@graph"] || [s]));
        } catch {
          errors.push(path + ": malformed JSON-LD");
        }
      }
      for (const type of ["Organization", "WebSite", "WebPage"])
        if (graph.filter((s) => s["@type"] === type).length !== 1)
          errors.push(path + ": expected one " + type);
      for (const s of graph) {
        if (s["@type"] === "Service" && !s.provider)
          errors.push(path + ": service provider missing");
        if (s["@type"] === "FAQPage")
          for (const q of s.mainEntity || [])
            if (
              !response.body.includes(q.name.replaceAll("&", "&amp;")) &&
              !content(nodes[0]).includes(q.name)
            )
              errors.push(path + ": schema question not in content");
      }
      const ids = new Set(nodes.map((n) => attrs(n).id).filter(Boolean));
      const links = [];
      for (const n of find("a")) {
        const a = attrs(n);
        if (!a.href || a.href === "#" || /^javascript:/i.test(a.href)) {
          errors.push(path + ": empty or invalid link");
          continue;
        }
        if (a.href.startsWith("#")) {
          if (!ids.has(a.href.slice(1)))
            errors.push(path + ": missing anchor " + a.href);
          continue;
        }
        if (a.href.startsWith("/")) links.push(a.href);
      }
      for (const n of find("img")) {
        const a = attrs(n);
        if (!("alt" in a)) errors.push(path + ": image missing alt");
        if (!a.width || !a.height)
          errors.push(path + ": image missing dimensions");
        if (a.src?.startsWith("/")) links.push(a.src);
      }
      const headings = nodes.filter((n) => /^h[1-6]$/.test(n.tagName));
      let level = 0;
      for (const h of headings) {
        const next = Number(h.tagName[1]);
        if (next > level + 1 && level > 0)
          warnings.push(path + ": heading jump " + level + " → " + next);
        level = next;
      }
      for (const link of new Set(links)) {
        const u = new URL(link, base);
        let target = await get(u.origin + u.pathname + u.search);
        if (target.status >= 300 && target.status < 400) {
          const location = target.headers.get("location");
          if (!location) {
            errors.push(path + ": redirect without location " + link);
            continue;
          }
          target = await get(new URL(location, base).href);
        }
        if (target.status !== 200)
          errors.push(
            path +
              ": broken internal link " +
              link +
              " (" +
              target.status +
              ")",
          );
        if (
          u.hash &&
          target.status === 200 &&
          !walk(parse(target.body)).some((n) => attrs(n).id === u.hash.slice(1))
        )
          errors.push(path + ": broken target anchor " + link);
      }
      results.push({
        path,
        title,
        descriptionLength: desc?.length,
        h1: content(h1[0] || {}),
        schemaTypes: graph.map((s) => s["@type"]),
        htmlBytes: Buffer.byteLength(response.body),
      });
    }),
  );
}
for (const [alias, dest] of [
  ["/solutions/hegrix-retail360/", "/hegrix-retail360/"],
  [
    "/solutions/real-estate-software-solutions/",
    "/real-estate-software-solutions/",
  ],
]) {
  const r = await get(base + alias);
  if (r.status !== 301 || r.headers.get("location") !== dest)
    errors.push(alias + ": invalid permanent redirect");
}
const seoPage = await get(base + "/services/seo/");
if (
  seoPage.status !== 200 ||
  !seoPage.body.includes("SEO Audits &amp; Search Strategy")
)
  errors.push(
    "SEO service must have a dedicated page with its own search intent",
  );
const missing = await get(base + "/this-route-does-not-exist/");
if (missing.status !== 404 || !missing.body.includes("noindex"))
  errors.push("Missing route must return 404 and noindex");
const robots = await get(base + "/robots.txt");
if (
  !robots.body.includes("Sitemap: https://hegrix.com/sitemap.xml") ||
  !robots.body.includes("Disallow: /api/")
)
  errors.push("robots.txt invalid");
const report = {
  generatedAt: new Date().toISOString(),
  base,
  pages: results.length,
  assetsAndURLs: cache.size,
  errors,
  warnings,
  results: results.sort((a, b) => a.path.localeCompare(b.path)),
};
fs.writeFileSync("docs/route-qa.json", JSON.stringify(report, null, 2));
console.log(
  JSON.stringify(
    { pages: results.length, urls: cache.size, errors, warnings },
    null,
    2,
  ),
);
if (errors.length) process.exitCode = 1;
