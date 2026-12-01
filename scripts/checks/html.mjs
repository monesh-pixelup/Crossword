// SEO and AEO checks on the HTML a page sends before any JavaScript runs, which is what search engines and AI
// crawlers read first, for the Site checks workflow (.github/workflows/site-checks.yml).
//
//   node scripts/checks/html.mjs --pages /,/pricing --target <url> --base <url> --out <file> [--robots-changed]
//
// Checks each page on the target (a preview or staging) and on the base (production). A problem the page also has on
// production goes under "old"; only "new" ones are the change's doing.
import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";

const { values: arg } = parseArgs({
  options: {
    pages: { type: "string" },
    target: { type: "string" },
    base: { type: "string" },
    out: { type: "string" },
    "robots-changed": { type: "boolean", default: false },
  },
});
const pages = arg.pages.split(",").filter(Boolean);
const AI_CRAWLERS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"];
const HEADERS = { "user-agent": "crossword-site-checks (+https://github.com/crossword-ai/website)" };

const get = async (url) => {
  try {
    const res = await fetch(url, { headers: HEADERS, redirect: "follow", signal: AbortSignal.timeout(30_000) });
    return { status: res.status, text: res.ok ? await res.text() : "" };
  } catch {
    return { status: 0, text: "" };
  }
};

const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&(nbsp|amp|lt|gt|quot|apos|#39);/g, (_, e) => ({ nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", "#39": "'" })[e]);
const text = (html) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const attrs = (tag) => {
  const out = {};
  for (const m of tag.matchAll(/([\w:-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) out[m[1].toLowerCase()] = decode(m[3] ?? m[4]);
  return out;
};

const read = (html) => {
  const schema = [];
  let schemaErrors = 0;
  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const walk = (x) => {
        if (Array.isArray(x)) return x.forEach(walk);
        if (!x || typeof x !== "object") return;
        if (x["@type"]) schema.push(...[x["@type"]].flat());
        if (x["@graph"]) walk(x["@graph"]);
      };
      walk(JSON.parse(m[1]));
    } catch {
      schemaErrors++;
    }
  }
  // Inline SVGs have <title>s of their own, and scripts hold the page's data for React: neither is page text.
  const clean = html.replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, " ");
  const meta = {};
  for (const m of clean.matchAll(/<meta\s[^>]*>/gi)) {
    const a = attrs(m[0]);
    const key = (a.property ?? a.name ?? "").toLowerCase();
    if (key && a.content !== undefined && !(key in meta)) meta[key] = a.content.trim();
  }
  let canonical = null;
  for (const m of clean.matchAll(/<link\s[^>]*>/gi)) {
    const a = attrs(m[0]);
    if ((a.rel ?? "").toLowerCase() === "canonical") canonical = a.href ?? null;
  }
  const title = clean.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const body = clean.replace(/<head\b[\s\S]*?<\/head>/i, " ");
  const links = new Set();
  for (const m of body.matchAll(/<a\s[^>]*>/gi)) {
    const href = attrs(m[0]).href;
    if (!href) continue;
    const path = href.startsWith("/") && !href.startsWith("//") ? href : href.match(/^https?:\/\/(www\.)?crossword\.ai(\/[^#?]*)?/)?.[2];
    if (path !== undefined) links.add((path || "/").split(/[#?]/)[0] || "/");
  }
  return {
    title: title ? text(title[1]) : null,
    description: meta.description ?? null,
    robots: meta.robots ?? null,
    og: { title: meta["og:title"] ?? null, description: meta["og:description"] ?? null, image: meta["og:image"] ?? null },
    canonical,
    h1: [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => text(m[1])),
    schema: [...new Set(schema)],
    schemaErrors,
    words: text(body).split(" ").filter((w) => /[a-z0-9]/i.test(w)).length,
    links: [...links].filter((p) => !p.startsWith("/docs")),
  };
};

// Problems a page has on its own, keyed so the same problem on production can be matched.
const problems = (page, info) => {
  const out = [];
  const add = (id, message) => out.push({ id, message });
  if (!info.title) add("title", "no page title");
  else if (info.title.length > 65) add("title-long", `title is ${info.title.length} characters, so search results cut it off (keep it under 60)`);
  if (!info.description) add("description", "no meta description");
  else if (info.description.length > 170) add("description-long", `meta description is ${info.description.length} characters, so search results cut it off (keep it under 160)`);
  if (!info.canonical) add("canonical", "no canonical link");
  else {
    let path = null;
    try {
      path = new URL(info.canonical, "https://crossword.ai").pathname.replace(/\/$/, "") || "/";
    } catch {}
    if (path !== page) add("canonical-path", `canonical link points to ${info.canonical}`);
  }
  for (const k of ["title", "description", "image"]) if (!info.og[k]) add(`og-${k}`, `no og:${k} share tag`);
  if (info.h1.length === 0) add("h1", "no H1 heading in the HTML");
  else if (info.h1.length > 1) add("h1-many", `${info.h1.length} H1 headings (keep one)`);
  if (info.schemaErrors) add("schema-error", `${info.schemaErrors} structured data block(s) that don't parse as JSON`);
  return out;
};

// robots.txt: may this crawler fetch this path? Longest matching rule wins; Allow wins a tie.
const allowed = (robots, agent, path) => {
  const groups = [];
  let group = null;
  for (const raw of robots.split("\n")) {
    const line = raw.replace(/#.*/, "").trim();
    const [key, ...rest] = line.split(":");
    const value = rest.join(":").trim();
    if (!key) continue;
    if (/^user-agent$/i.test(key)) {
      if (!group || group.rules.length) groups.push((group = { agents: [], rules: [] }));
      group.agents.push(value.toLowerCase());
    } else if (/^(allow|disallow)$/i.test(key) && group) group.rules.push({ allow: /^allow$/i.test(key), path: value });
  }
  const mine = groups.filter((g) => g.agents.includes(agent.toLowerCase()));
  const rules = (mine.length ? mine : groups.filter((g) => g.agents.includes("*"))).flatMap((g) => g.rules);
  let best = null;
  for (const r of rules) {
    if (!r.path) continue;
    const re = new RegExp("^" + r.path.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
    if (!re.test(path)) continue;
    if (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow)) best = r;
  }
  return best ? best.allow : true;
};

const pool = async (items, size, fn) => {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i]);
      }
    }),
  );
  return out;
};

const result = { pages: [], links: { checked: 0, more: 0 }, sitemap: true, crawlers: {}, robotsChanged: arg["robots-changed"] };
const sitemap = async (base) => {
  const { text: xml } = await get(`${base}/sitemap.xml`);
  return new Set([...xml.matchAll(/<loc>\s*https?:\/\/[^/<]+(\/[^<]*)?\s*<\/loc>/g)].map((m) => (m[1] ?? "/").replace(/\/$/, "") || "/"));
};
const [targetMap, baseMap] = await Promise.all([sitemap(arg.target), sitemap(arg.base)]);
result.sitemap = targetMap.size > 0;

const linkPages = new Map();
for (const page of pages) {
  const [t, b] = await Promise.all([get(arg.target + page), get(arg.base + page)]);
  const entry = { path: page, status: t.status, baseStatus: b.status, new: [], old: [], fixed: [] };
  result.pages.push(entry);
  if (t.status !== 200) {
    entry.new.push({ id: "status", message: `the page answers HTTP ${t.status || "nothing"}` });
    continue;
  }
  const ti = read(t.text);
  const bi = b.status === 200 ? read(b.text) : null;
  Object.assign(entry, { title: ti.title, words: ti.words, baseWords: bi?.words ?? null, schema: ti.schema, baseSchema: bi?.schema ?? null });
  const tp = problems(page, ti);
  const bp = bi ? problems(page, bi) : [];
  const hidden = /noindex/i.test(ti.robots ?? "");
  entry.hidden = hidden;
  if (!hidden && result.sitemap && !targetMap.has(page)) tp.push({ id: "sitemap", message: "not listed in /sitemap.xml" });
  if (bi && !/noindex/i.test(bi.robots ?? "") && baseMap.size && !baseMap.has(page))
    bp.push({ id: "sitemap", message: "not listed in /sitemap.xml" });
  // AEO: the words have to be in the HTML. Much less text than production means content moved into JavaScript.
  if (bi && bi.words >= 100 && ti.words < 0.7 * bi.words)
    tp.push({ id: "words", message: `${ti.words} words in the HTML, down from ${bi.words} on production (text that only appears after JavaScript runs is invisible to most AI crawlers)` });
  if (!bi && ti.words < 150) tp.push({ id: "words", message: `only ${ti.words} words in the HTML for search engines and AI crawlers to read` });
  for (const type of bi?.schema ?? []) if (!ti.schema.includes(type)) tp.push({ id: `schema-${type}`, message: `${type} structured data is gone (production has it)` });
  const oldIds = new Set(bp.map((p) => p.id));
  const newIds = new Set(tp.map((p) => p.id));
  for (const p of tp) (oldIds.has(p.id) ? entry.old : entry.new).push(p);
  for (const p of bp) if (!newIds.has(p.id) && p.message) entry.fixed.push(p);
  for (const l of ti.links) {
    if (!linkPages.has(l)) linkPages.set(l, []);
    linkPages.get(l).push(page);
  }
}

// Links between pages: a link that breaks here but works on production is new.
const LIMIT = 120;
const links = [...linkPages.keys()].sort();
result.links.checked = Math.min(links.length, LIMIT);
result.links.more = Math.max(0, links.length - LIMIT);
const statuses = await pool(links.slice(0, LIMIT), 8, async (l) => [l, (await get(arg.target + l)).status]);
for (const [link, code] of statuses) {
  if (code > 0 && code < 400) continue;
  const was = (await get(arg.base + link)).status;
  const broken = was > 0 && was < 400 ? "new" : "old";
  for (const page of linkPages.get(link)) {
    const entry = result.pages.find((p) => p.path === page);
    entry[broken].push({ id: `link-${link}`, message: `link to ${link} answers HTTP ${code || "nothing"}` });
  }
}

const robots = await get(`${arg.base}/robots.txt`);
for (const agent of AI_CRAWLERS) result.crawlers[agent] = robots.status === 200 ? allowed(robots.text, agent, "/") : null;

writeFileSync(arg.out, JSON.stringify(result, null, 1) + "\n");
console.log(result.pages.map((p) => `${p.path}: ${p.new.length} new, ${p.old.length} old`).join("\n"));
