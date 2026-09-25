// Helpers for tests that inspect the static export in out/ (run "npm run build" first).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(ROOT, "out");

export const ROUTES = [
  "/",
  "/our-services",
  "/our-team",
  "/our-panelship",
  "/news-events",
  "/contact",
  "/disclaimers",
  "/hiring",
  "/team-bonding",
];

/** Raw HTML of a built route. */
export function page(route) {
  const rel = route === "/" ? "index.html" : join(route.replace(/^\/|\/$/g, ""), "index.html");
  const file = join(OUT, rel);
  if (!existsSync(file)) throw new Error(`Missing out/${rel}. Run "npm run build" first.`);
  return readFileSync(file, "utf8");
}

/** HTML without <script> blocks, so matches only hit rendered markup (not the RSC payload). */
export function markup(html) {
  return html.replace(/<script\b[\s\S]*?<\/script>/gi, "");
}

/** Rendered text: tags stripped, common entities decoded, whitespace collapsed. */
export function text(html) {
  return markup(html)
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Number of matches of a string (literal) or RegExp. */
export function count(haystack, pattern) {
  const re =
    pattern instanceof RegExp
      ? new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`)
      : new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
  return (haystack.match(re) || []).length;
}

/** All built CSS concatenated. */
export function css() {
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (full.endsWith(".css")) files.push(full);
    }
  };
  walk(join(OUT, "_next"));
  return files.map((file) => readFileSync(file, "utf8")).join("\n");
}
