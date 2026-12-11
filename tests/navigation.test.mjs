import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import { typescriptModuleUrl } from "../scripts/load-typescript.mjs";
const catalog = await import(typescriptModuleUrl("src/data/catalog.ts"));
const navigation = await import(typescriptModuleUrl("src/data/navigation.ts"));
const { serviceFocus } = await import(
  typescriptModuleUrl("src/data/serviceFocus.ts")
);
const { additionalOdooServices, additionalOdooFaq } = await import(
  typescriptModuleUrl("src/data/odooServices.ts")
);
const { odooServiceDetails } = await import(
  typescriptModuleUrl("src/data/odooServiceDetails.ts")
);
const ids = (groups) =>
  groups.flatMap((c) =>
    c.groups ? c.groups.flatMap((g) => g.slugs) : c.slugs,
  );
test("every service appears exactly once in categorized navigation", () => {
  const slugs = ids(navigation.serviceNavigation);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.deepEqual(
    [...slugs].sort(),
    catalog.servicePages.map((p) => p.slug).sort(),
  );
});
test("all solution and industry routes are represented without duplicates", () => {
  for (const [groups, pages] of [
    [navigation.solutionNavigation, catalog.solutionPages],
    [navigation.industryNavigation, catalog.industryPages],
  ]) {
    const slugs = ids(groups);
    assert.equal(new Set(slugs).size, slugs.length);
    assert.deepEqual(slugs.sort(), pages.map((p) => p.slug).sort());
  }
});
test("all old service URLs are retained", () => {
  const before = JSON.parse(
    fs.readFileSync("docs/service-coverage-before.json", "utf8"),
  );
  for (const p of before)
    assert.ok(
      catalog.servicePages.some((s) => s.slug === p.slug),
      p.slug,
    );
});
test("every service has distinct metadata and focused implementation content", () => {
  const slugs = catalog.servicePages.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.equal(
    new Set(catalog.servicePages.map((p) => p.description)).size,
    slugs.length,
  );
  for (const p of catalog.servicePages) {
    assert.ok(p.title && p.keyword && p.description, p.slug);
    assert.ok(serviceFocus[p.slug]?.length >= 3, p.slug);
    for (const s of serviceFocus[p.slug])
      assert.equal(s.split("|").length, 2, p.slug);
  }
});
test("additional Odoo services have useful scope and topic-specific questions", () => {
  assert.equal(additionalOdooServices.length, 8);
  for (const p of additionalOdooServices) {
    assert.ok(serviceFocus[p.slug].every((s) => s.length > 80));
    assert.ok(additionalOdooFaq[p.slug]?.[0]?.text.length > 100);
  }
});
test("Odoo hub covers every Odoo service and existing solution URLs stay canonical", () => {
  const odoo = navigation.serviceNavigation.find((c) => c.id === "odoo");
  assert.deepEqual(
    odoo.groups.flatMap((g) => g.slugs).sort(),
    catalog.servicePages
      .filter((p) => p.slug.includes("odoo"))
      .map((p) => p.slug)
      .sort(),
  );
  assert.equal(
    navigation.solutionHref("hegrix-retail360"),
    "/hegrix-retail360/",
  );
  assert.equal(
    navigation.solutionHref("real-estate-software-solutions"),
    "/real-estate-software-solutions/",
  );
});
test("every Odoo service has dedicated content and valid related services", () => {
  const slugs = ids(navigation.serviceNavigation.filter((c) => c.id === "odoo"));
  assert.deepEqual(Object.keys(odooServiceDetails).sort(), [...slugs].sort());
  const pages = Object.values(odooServiceDetails);
  for (const field of ["description", "overview", "example"])
    assert.equal(new Set(pages.map((p) => p[field])).size, slugs.length, field);

  for (const slug of slugs) {
    const detail = odooServiceDetails[slug];
    for (const field of ["scope", "delivery", "faq"]) {
      assert.ok(detail[field].length >= 3, `${slug} ${field}`);
      for (const [title, text] of detail[field])
        assert.ok(title.trim() && text.trim(), `${slug} ${field}`);
    }
    assert.equal(new Set(detail.related).size, detail.related.length, slug);
    for (const related of detail.related)
      assert.ok(slugs.includes(related) && related !== slug, related);
  }
});
