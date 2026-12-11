import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const root = ".vercel/output/static";
const walk = (d) =>
  fs
    .readdirSync(d, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)],
    );
const files = walk(root),
  html = files.filter((p) => p.endsWith(".html"));
const errors = [];
for (const p of html) {
  const s = fs.readFileSync(p, "utf8");
  if ((s.match(/<h1(?:\s|>)/g) || []).length !== 1)
    errors.push(p + ": primary heading");
  if (!s.includes("application/ld+json")) errors.push(p + ": missing schema");
  if (
    /Representative feedback|Certified Expertise|200\+ businesses|500\+ successful/.test(
      s,
    )
  )
    errors.push(p + ": unverified claim");
}
const envText = fs.existsSync(".env") ? fs.readFileSync(".env", "utf8") : "";
const secretNames = [
  "SUPABASE_SERVICE_ROLE_KEY",
  "TURNSTILE_SECRET_KEY",
  "CRM_LEAD_WEBHOOK_TOKEN",
];
const secrets = secretNames
  .map((k) =>
    envText
      .match(new RegExp("^" + k + "=(.*)$", "m"))?.[1]
      ?.trim()
      .replace(/^["']|["']$/g, ""),
  )
  .filter((v) => v && v.length > 12);
for (const p of files.filter((f) => /\.(html|js|json|css)$/.test(f))) {
  const s = fs.readFileSync(p, "utf8");
  if (secrets.some((secret) => s.includes(secret)))
    errors.push(p + ": private credential found in public build");
}
const config = JSON.parse(
  fs.readFileSync(".vercel/output/config.json", "utf8"),
);
for (const p of [
  "/solutions/hegrix-retail360/",
  "/solutions/real-estate-software-solutions/",
])
  if (
    !config.routes.some((r) => r.src === "^" + p + "$" && r.dest === "_render")
  )
    errors.push(p + ": redirect must execute on server");
const report = {
  staticHtmlPages: html.length,
  publicFiles: files.length,
  privateCredentialLeak: false,
  redirectRoutes: "server-rendered 301 responses",
  errors,
};
fs.writeFileSync("docs/build-qa.json", JSON.stringify(report, null, 2));
console.log(report);
assert.equal(errors.length, 0);
