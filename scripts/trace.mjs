// Lists the files under src/ that nothing reaches from a page, a route or the middleware, and the packages in use.
//   node scripts/trace.mjs            lists them
//   node scripts/trace.mjs --delete   removes them
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve("src");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(SRC);
const isEntry = (f) => path.dirname(f) === SRC || /^(page|layout|route|loading|not-found|error|global-error|sitemap|robots)\.jsx?$/.test(path.basename(f)) && f.startsWith(path.join(SRC, "app"));
const SPEC = /(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s*|@import\s+|new URL\(\s*)["']([^"'\n]+)["']/g;
const packages = new Set(), missing = [], seen = new Set();
const find = (base) => [base, `${base}.js`, `${base}.jsx`, `${base}.mjs`, `${base}.json`, path.join(base, "index.js"), path.join(base, "index.jsx")].find((p) => fs.existsSync(p) && fs.statSync(p).isFile());

function visit(file) {
  if (seen.has(file)) return;
  seen.add(file);
  if (!/\.(jsx?|mjs|css)$/.test(file)) return;
  const text = fs.readFileSync(file, "utf8").replace(/^\s*\/\/.*$/gm, "");
  for (const [, spec] of text.matchAll(SPEC)) {
    const base = spec.startsWith("@/") ? path.join(SRC, spec.slice(2)) : spec.startsWith(".") ? path.resolve(path.dirname(file), spec) : null;
    if (!base) { if (/^[@a-z][\w@/.-]*$/.test(spec)) packages.add(spec); continue; }
    const hit = find(base);
    if (hit) visit(hit); else missing.push(`${path.relative(SRC, file)} -> ${spec}`);
  }
}
files.filter(isEntry).forEach(visit);
const unused = files.filter((f) => !seen.has(f));
console.log(`${seen.size} files in use, ${unused.length} not reached`);
console.log("packages:", [...packages].sort().join(", "));
if (missing.length) console.log("missing:\n  " + missing.join("\n  "));
if (process.argv.includes("--delete")) unused.forEach((f) => fs.rmSync(f));
else if (process.argv.includes("--list")) console.log(unused.map((f) => path.relative(SRC, f)).join("\n"));
