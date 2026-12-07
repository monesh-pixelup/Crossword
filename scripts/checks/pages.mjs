// Which pages a change reaches, for the Site checks workflow (.github/workflows/site-checks.yml).
//
//   node scripts/checks/pages.mjs <from> <to>
//
// <from> and <to> are git revisions. Reads the files that changed between them and the tree at <to> (nothing is
// checked out or run), follows every page's imports and layouts, and prints JSON:
//   { "pages": [...], "more": [...], "sitewide": bool, "robots": bool, "changed": n }
// "pages" are the ones to measure, at most MAX, most directly changed first. "more" are the other pages the change
// reaches. A change to code every page shares (the root layout, next.config.ts, ...) reaches them all, so the key
// pages go first.
import { execFileSync } from "node:child_process";
import { posix } from "node:path";

const MAX = 6;
const KEY = ["/", "/pricing", "/conversational-interface", "/blog"];
const CODE = /\.(tsx?|jsx?|mjs|cjs|css)$/;
// Change what every page serves without any page importing them.
const SITEWIDE =
  /^(next\.config\.ts|proxy\.ts|worker\.ts|open-next\.config\.ts|wrangler\.jsonc|package(-lock)?\.json|tsconfig\.json|postcss\.config\.m?js|\.node-version|public\/_headers|public\/_redirects|scripts\/blog\/.+|scripts\/sitemap-pages\.mjs|app\/[^/]+\.(png|ico|jpg|svg|txt))$/;
// Never reach a page.
const IGNORED =
  /^(\.github\/|scripts\/(checks|og)\/|sanity\/|\.sanity\/|[^/]+\.md$|content\/blog\/SYNC\.md$|eslint\.config\.mjs$|\.gitignore$|app\/.*(not-found\.tsx|route\.ts|sitemap\.ts)$)/;
// Decide what search engines and AI crawlers may read. Previews and staging always turn crawlers away, so a change
// here can only be checked by hand.
const ROBOTS = /^(app\/robots\.ts|proxy\.ts|worker\.ts|public\/_headers)$/;
// Built from content/ before every build, so a content change reaches the pages that import the built file.
const BUILT = [
  [/^content\/testimonials\.yml$/, "modules/landing/content/testimonials.generated.json"],
  [/^content\/blog\//, "modules/blog/content/posts.generated.json"],
];

const [from, to] = process.argv.slice(2);
if (!from || !to) {
  console.error("usage: node scripts/checks/pages.mjs <from> <to>");
  process.exit(2);
}
const git = (args, input) => execFileSync("git", args, { input, maxBuffer: 1 << 28 });
const changed = git(["diff", "--name-only", "--no-renames", from, to]).toString().split("\n").filter(Boolean);
const tree = new Set(git(["ls-tree", "-r", "--name-only", to]).toString().split("\n").filter(Boolean));

// Every code file and blog post at <to>, read in one batch.
const src = new Map();
{
  const files = [...tree].filter(
    (f) => (/^(app|components|lib|modules)\//.test(f) && CODE.test(f)) || /^content\/blog\/posts\/[^/]+\.md$/.test(f),
  );
  const out = git(["cat-file", "--batch"], files.map((f) => `${to}:${f}`).join("\n") + "\n");
  let pos = 0;
  for (const f of files) {
    const nl = out.indexOf(10, pos);
    const header = out.toString("utf8", pos, nl).split(" ");
    if (header[1] !== "blob") {
      pos = nl + 1;
      continue;
    }
    const size = Number(header[2]);
    src.set(f, out.toString("utf8", nl + 1, nl + 1 + size));
    pos = nl + 2 + size;
  }
}

const EXTS = ["", ".tsx", ".ts", ".jsx", ".js", ".mjs", ".cjs", ".json", ".css"];
const resolve = (file, spec) => {
  let base;
  if (spec.startsWith("@/")) base = spec.slice(2);
  else if (spec.startsWith(".")) base = posix.join(posix.dirname(file), spec);
  else return null;
  for (const e of EXTS) if (tree.has(base + e)) return base + e;
  for (const e of EXTS.slice(1)) if (tree.has(`${base}/index${e}`)) return `${base}/index${e}`;
  return base.endsWith(".generated.json") ? base : null;
};

// A file's imports: { to, names } (names: the Set imported, or null for all of it). A re-export also has `map`, from
// each name it exports to the name it takes from `to`, so a page that takes one component from a module's index only
// reaches that component.
const parsed = new Map();
const names = (clause) => {
  const m = clause.trim().match(/^\{([^}]*)\}$/);
  if (!m) return null;
  const map = new Map();
  for (const part of m[1].split(",")) {
    const [name, as] = part.replace(/^\s*type\s+/, "").trim().split(/\s+as\s+/);
    if (name && !/^type\s/.test(part.trim())) map.set((as ?? name).trim(), name.trim());
  }
  return map;
};
const parse = (file) => {
  if (parsed.has(file)) return parsed.get(file);
  const text = src.get(file) ?? "";
  const list = [];
  const add = (spec, edge) => {
    const target = resolve(file, spec);
    if (target) list.push({ to: target, names: null, ...edge });
  };
  if (file.endsWith(".css")) {
    for (const m of text.matchAll(/@import\s+(?:url\()?\s*["']([^"']+)["']/g)) add(m[1]);
    for (const m of text.matchAll(/url\(\s*["']?(\.{1,2}\/[^"')?#]+)/g)) add(m[1]);
  } else if (CODE.test(file)) {
    for (const m of text.matchAll(/(?:^|[\n;])\s*(import|export)\s+(type\s+)?([^;'"]*?)\s*from\s*["']([^"']+)["']/g)) {
      const [, kind, type, clause, spec] = m;
      if (type) continue;
      if (kind === "import") {
        const map = names(clause);
        add(spec, { names: map ? new Set(map.values()) : null });
      } else if (/^\*\s+as\s+(\w+)$/.test(clause.trim())) {
        add(spec, { map: new Map([[clause.trim().split(/\s+/)[2], "*"]]) });
      } else if (clause.trim() === "*") {
        add(spec, { map: null });
      } else {
        const map = names(clause);
        if (map?.size) add(spec, { map });
      }
    }
    for (const m of text.matchAll(/(?:^|[\n;])\s*import\s*["']([^"']+)["']/g)) add(m[1]);
    for (const m of text.matchAll(/\b(?:import|require)\(\s*["']([^"']+)["']\s*\)/g)) add(m[1]);
  }
  parsed.set(file, list);
  return list;
};

// Every file `entry` reaches, with its import depth.
const reach = (entry, depth0 = 0) => {
  const depth = new Map();
  const asked = new Map();
  const queue = [[entry, null, depth0]];
  while (queue.length) {
    const [file, want, d] = queue.shift();
    if (asked.has(file)) {
      const prev = asked.get(file);
      if (prev === null || (want && [...want].every((n) => prev.has(n)))) continue;
      asked.set(file, want === null ? null : new Set([...prev, ...want]));
    } else asked.set(file, want);
    if (!depth.has(file)) depth.set(file, d);
    for (const e of parse(file)) {
      if (!("map" in e)) queue.push([e.to, e.names, d + 1]);
      else if (e.map === null) queue.push([e.to, want, d + 1]);
      else {
        const picked = want === null ? [...e.map.values()] : [...want].filter((n) => e.map.has(n)).map((n) => e.map.get(n));
        if (picked.includes("*")) queue.push([e.to, null, d + 1]);
        else if (picked.length) queue.push([e.to, new Set(picked), d + 1]);
      }
    }
  }
  return depth;
};

// The newest published blog post stands in for the post page.
const newestPost = () => {
  let best = null;
  for (const [f, text] of src) {
    if (!f.startsWith("content/blog/posts/")) continue;
    const front = text.split(/^---\s*$/m)[1] ?? "";
    if (/^archived:\s*true\s*$/m.test(front)) continue;
    const at = Date.parse((front.match(/^publishAt:\s*"?([^"\n]+)"?\s*$/m) ?? [])[1] ?? "");
    if (!(at <= Date.now())) continue;
    if (!best || at > best.at) best = { at, slug: posix.basename(f, ".md") };
  }
  return best && `/blog/${best.slug}`;
};

// Pages: every app/**/page.* outside private folders, with the layouts above it and the files beside it.
const pages = [];
for (const f of tree) {
  const m = f.match(/^app\/(.*?)\/?page\.(tsx|ts|jsx|js|mdx)$/);
  if (!m || /(^|\/)[_@]/.test(m[1])) continue;
  const dirs = m[1] ? m[1].split("/") : [];
  let path = "/" + dirs.filter((s) => !/^\(.*\)$/.test(s)).join("/");
  if (path.includes("[")) {
    if (path !== "/blog/[slug]") continue;
    path = newestPost();
    if (!path) continue;
  }
  const dir = posix.dirname(f);
  const depth = reach(f);
  const own = [...tree].filter((x) => posix.dirname(x) === dir && x !== f);
  for (const x of own) for (const [y, d] of reach(x)) if (!depth.has(y)) depth.set(y, d);
  for (let i = 0; i <= dirs.length; i++) {
    const at = ["app", ...dirs.slice(0, i)].join("/");
    for (const name of ["layout", "template"])
      for (const ext of ["tsx", "ts", "jsx", "js"])
        if (tree.has(`${at}/${name}.${ext}`))
          for (const [y, d] of reach(`${at}/${name}.${ext}`, 100)) if (!depth.has(y)) depth.set(y, d);
  }
  pages.push({ path, dir, depth, template: f.includes("[slug]") });
}

// For each page, how directly the change reaches it (lower is more direct).
const hit = new Map();
const touch = (page, d) => hit.set(page.path, Math.min(hit.get(page.path) ?? Infinity, d));
let sitewide = false;
let robots = false;
for (const f of changed) {
  if (ROBOTS.test(f)) robots = true;
  if (IGNORED.test(f)) continue;
  if (SITEWIDE.test(f)) {
    sitewide = true;
    for (const p of pages) touch(p, 200);
    continue;
  }
  const post = f.match(/^content\/blog\/posts\/([^/]+)\.md$/);
  if (post && tree.has(f)) {
    const path = `/blog/${post[1]}`;
    if (!pages.some((p) => p.path === path)) {
      const template = pages.find((p) => p.template);
      if (template) pages.push({ ...template, path, template: false });
    }
    touch(pages.find((p) => p.path === path) ?? { path }, 0);
  }
  const built = BUILT.find(([re]) => re.test(f));
  const target = built ? built[1] : f;
  let reached = false;
  for (const p of pages) {
    if (p.depth.has(target)) {
      touch(p, p.depth.get(target));
      reached = true;
    } else if (f.startsWith(p.dir + "/") && !f.slice(p.dir.length + 1).includes("/")) {
      touch(p, 0);
      reached = true;
    } else if (f.startsWith("public/")) {
      const url = "/" + f.slice("public/".length);
      for (const [y, d] of p.depth)
        if (src.get(y)?.includes(url)) {
          touch(p, d);
          reached = true;
          break;
        }
    }
  }
  // Code nothing imports, a deleted file or an unused picture reaches no page. Anything else unknown counts as shared.
  if (!reached && !/^(app|components|lib|modules|public|content)\//.test(f) && tree.has(f)) {
    sitewide = true;
    for (const p of pages) touch(p, 200);
  }
}
if (pages.length && pages.every((p) => hit.has(p.path))) sitewide = true;

const key = (p) => (KEY.includes(p) ? KEY.indexOf(p) : KEY.length);
const ranked = [...hit.keys()].sort(
  (a, b) => hit.get(a) - hit.get(b) || key(a) - key(b) || a.localeCompare(b),
);
console.log(
  JSON.stringify({
    pages: ranked.slice(0, MAX),
    more: ranked.slice(MAX),
    sitewide,
    robots,
    changed: changed.length,
  }),
);
