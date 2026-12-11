import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
const cache = new Map();
export function typescriptModuleUrl(file) {
  const resolved = path.resolve(file);
  if (cache.has(resolved)) return cache.get(resolved);
  let source = fs.readFileSync(resolved, "utf8");
  source = source.replace(
    /from\s+(["'])(\.[^"']+)\1/g,
    (_full, _quote, specifier) => {
      const target = path.resolve(
        path.dirname(resolved),
        specifier + (path.extname(specifier) ? "" : ".ts"),
      );
      return "from " + JSON.stringify(typescriptModuleUrl(target));
    },
  );
  const js = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const url =
    "data:text/javascript;base64," + Buffer.from(js).toString("base64");
  cache.set(resolved, url);
  return url;
}
