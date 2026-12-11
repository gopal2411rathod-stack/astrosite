import fs from "node:fs";
import assert from "node:assert/strict";
import { parse } from "parse5";
import { typescriptModuleUrl } from "./load-typescript.mjs";
const { servicePages } = await import(
  typescriptModuleUrl("src/data/catalog.ts")
);
const base = process.env.QA_BASE_URL || "http://localhost:4321";
const walk = (n) => [n, ...(n.childNodes || []).flatMap(walk)];
const attrs = (n) =>
  Object.fromEntries((n.attrs || []).map((a) => [a.name, a.value]));
const root = walk(parse(await (await fetch(base + "/")).text()));
const nav = root.find(
  (n) => n.tagName === "nav" && attrs(n).id === "primary-nav",
);
const links = walk(nav)
  .filter((n) => n.tagName === "a")
  .map((n) => attrs(n).href);
const directory = walk(parse(await (await fetch(base + "/services/")).text()))
  .filter((n) => n.tagName === "a")
  .map((n) => attrs(n).href);
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
const pages = [];
for (const p of servicePages) {
  const href = "/services/" + p.slug + "/";
  const r = await fetch(base + href, { redirect: "manual" });
  pages.push({
    slug: p.slug,
    title: p.title,
    status: r.status,
    location: r.headers.get("location"),
    inNavigation: links.includes(href),
    inDirectory: directory.includes(href),
    inSitemap: sitemap.includes("https://hegrix.com" + href),
  });
}
const report = {
  total: pages.length,
  odoo: pages.filter((p) => p.slug.includes("odoo")).length,
  missing: pages.filter(
    (p) =>
      p.status !== 200 || !p.inNavigation || !p.inDirectory || !p.inSitemap,
  ),
  pages,
};
fs.writeFileSync(
  "docs/service-coverage-after.json",
  JSON.stringify(report, null, 2),
);
console.log(
  JSON.stringify(
    {
      services: report.total,
      odooServices: report.odoo,
      missing: report.missing,
    },
    null,
    2,
  ),
);
assert.equal(
  report.missing.length,
  0,
  "Every service needs a dedicated page, navigation link, directory link and sitemap entry",
);
