/* Builds the copy of the site for GitHub Pages, which has no server.
   It changes the source files before building, so it runs only in GitHub Actions (or on a throwaway copy: node scripts/pages.mjs /folder --yes). */
import { execSync } from "node:child_process";
import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = process.argv[2];
if (!/^\/[\w.-]+$/.test(base ?? "")) throw new Error('give the folder, such as "/civilia-steep-mall"');
if (!process.env.GITHUB_ACTIONS && process.argv[3] !== "--yes") throw new Error("this rewrites source files: run it on a copy, with --yes");

const edit = (file, change) => {
  const before = readFileSync(file, "utf8");
  const after = change(before);
  if (after === before) throw new Error(`nothing changed in ${file}`);
  writeFileSync(file, after);
};

/* what needs a server: the redirects, and the articles, which come from the dashboard */
rmSync("src/proxy.ts");
rmSync("src/app/(site)/[locale]/news/[slug]", { recursive: true });
/* the Arabic addresses are translated by the server too: here both languages use the English ones */
edit("src/i18n/routing.ts", (s) => s.replace(/en: ("[^"]+"),(\s+)ar: "[^"]+"/g, "en: $1,$2ar: $1"));
/* a copy: search engines keep to the real site */
edit("src/app/(site)/[locale]/layout.tsx", (s) => s.replaceAll("index: true", "index: false"));
for (const page of ["about", "careers", "contact", "projects", "projects/civ-west"])
  edit(`src/app/(site)/[locale]/${page}/page.tsx`, (s) => s.replaceAll("index: true", "index: false"));
edit("src/app/(steep)/[locale]/layout.tsx", (s) => s.replace("    alternates:", "    robots: { index: false },\n    alternates:"));

execSync("npx next build", { stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_BASE: base } });

/* addresses of files in public/ start at the root of the domain: point them at the folder */
const files = /(["'(]|\\")\/(assets|fonts|steep|brochure\.pdf|site\.webmanifest|icon\.svg)(?=[/"')\\?]|$)/gm;
for (const f of readdirSync("out", { recursive: true })) {
  if (!/\.(html|js|css|txt)$/.test(f)) continue;
  const path = join("out", f), s = readFileSync(path, "utf8"), t = s.replace(files, `$1${base}/$2`);
  if (t !== s) writeFileSync(path, t);
}
writeFileSync("out/index.html", '<!doctype html><meta charset="utf-8"><title>CIVILIA Developments</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=en/">');
writeFileSync("out/.nojekyll", "");
