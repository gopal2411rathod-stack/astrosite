import fs from "node:fs";
import { parse } from "parse5";
import { typescriptModuleUrl } from "./load-typescript.mjs";
const { servicePages } = await import(
  typescriptModuleUrl("src/data/catalog.ts")
);
const walk = (n) => [n, ...(n.childNodes || []).flatMap(walk)];
const root = walk(parse(await (await fetch("http://localhost:4321/")).text()));
const nav = root.find(
  (n) =>
    n.tagName === "nav" &&
    n.attrs.some((a) => a.name === "id" && a.value === "primary-nav"),
);
const links = walk(nav)
  .filter((n) => n.tagName === "a")
  .map((n) => n.attrs.find((a) => a.name === "href")?.value);
const pages = [];
for (const p of servicePages) {
  const r = await fetch("http://localhost:4321/services/" + p.slug + "/", {
    redirect: "manual",
  });
  pages.push({
    slug: p.slug,
    title: p.title,
    status: r.status,
    location: r.headers.get("location"),
    inNavigation: links.includes("/services/" + p.slug + "/"),
  });
}
fs.writeFileSync(
  process.argv[2] || "docs/service-coverage-snapshot.json",
  JSON.stringify(pages, null, 2),
);
console.log(
  JSON.stringify(
    {
      total: pages.length,
      missing: pages.filter((p) => p.status === 404),
      notDedicated: pages.filter((p) => p.status !== 200),
      odoo: pages.filter((p) => p.slug.includes("odoo")),
      servicesNotInNavigation: pages.filter((p) => !p.inNavigation).length,
    },
    null,
    2,
  ),
);
