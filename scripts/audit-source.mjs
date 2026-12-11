import fs from "node:fs";
import path from "node:path";
const walk = (d) =>
  fs
    .readdirSync(d, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)],
    );
const files = walk("src");
const audit = files.map((file) => {
  const s = fs.readFileSync(file, "utf8");
  return {
    file,
    bytes: Buffer.byteLength(s),
    headings: [...s.matchAll(/<h[123][^>]*>([\s\S]*?)<\/h[123]>/g)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").trim(),
    ),
    links: [...new Set([...s.matchAll(/href=["']([^"']+)/g)].map((m) => m[1]))],
    forms: (s.match(/<form/g) || []).length,
    scripts: (s.match(/<script/g) || []).length,
    schemas: (s.match(/application\/ld\+json|@type/g) || []).length,
    issues: [
      ...new Set(
        [
          ...s.matchAll(
            /[^\n]*(?:Certified|certifications|guarantee|testimonial|99\.9|500\+|200\+|98%|zero downtime|Plano)[^\n]*/gi,
          ),
        ].map((m) => m[0].trim().slice(0, 260)),
      ),
    ],
  };
});
fs.writeFileSync(
  "docs/current-source-audit.json",
  JSON.stringify(audit, null, 2),
);
console.log(
  JSON.stringify({
    files: files.length,
    bytes: audit.reduce((n, f) => n + f.bytes, 0),
    withClaims: audit.filter((f) => f.issues.length).length,
    routeFiles: audit.filter((f) =>
      f.file.startsWith("src" + path.sep + "pages"),
    ).length,
  }),
);
