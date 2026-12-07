// Writes the Site checks report that goes on the issue, from what pages.mjs, speed.mjs and html.mjs wrote into one
// folder, for the Site checks workflow (.github/workflows/site-checks.yml).
//
//   node scripts/checks/report.mjs --dir <folder> --out report.md --command approved|"ship it" --stage preview|staging
//     --sha <commit> --target <url> --base <url> [--branch <name>] [--fix] [--ai-skip] [--dry-run] [--ships-file <file>]
//
// Prints the number of new problems. The first line of the report is the marker Issue commands looks for: the same
// command again goes ahead only when the issue has a report for the exact commit it would merge or ship.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

const { values: arg } = parseArgs({
  options: {
    dir: { type: "string" },
    out: { type: "string" },
    command: { type: "string" },
    stage: { type: "string" },
    sha: { type: "string" },
    target: { type: "string" },
    base: { type: "string" },
    branch: { type: "string", default: "" },
    fix: { type: "boolean", default: false },
    "ai-skip": { type: "boolean", default: false },
    "dry-run": { type: "boolean", default: false },
    "ships-file": { type: "string", default: "" },
  },
});
const json = (file) => (existsSync(join(arg.dir, file)) ? JSON.parse(readFileSync(join(arg.dir, file), "utf8")) : null);
const plan = json("pages.json") ?? { pages: [], more: [] };
const html = json("html.json");
const speed = readdirSync(arg.dir)
  .filter((f) => /^speed-.+\.json$/.test(f))
  .map((f) => json(f));
const DROP = 5;
const FLOOR = { phone: 50, desktop: 80 };
const COVERED = new Set(["document-title", "meta-description", "http-status-code", "canonical"]);

const mb = (b) => (b == null ? "?" : b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.round(b / 1e3)} KB`);
const ms = (v) => (v == null ? "?" : v >= 1000 ? `${(v / 1000).toFixed(1)} s` : `${Math.round(v)} ms`);
const name = (p) => (p === "/" ? "Home" : p);
const link = (p) => `[${name(p)}](${arg.target}${p})`;
const pair = (b, t) => (b == null ? `${t ?? "?"}` : `${b} → ${t ?? "?"}`);

const fresh = [];
const old = [];
const fixed = [];
const unmeasured = [];
const find = (page, device) => speed.find((s) => s?.page === page && s?.device === device);

for (const page of plan.pages) {
  for (const device of ["phone", "desktop"]) {
    const s = find(page, device);
    if (!s || s.target?.error) {
      unmeasured.push(`${name(page)}, ${device}: ${s?.target?.error ?? "no result"}`);
      continue;
    }
    const t = s.target;
    const b = s.base && !s.base.error ? s.base : null;
    // Lighthouse varies from run to run, so a drop counts only when every run of the change scored below every run
    // of production.
    if (b && t.performance < b.performance - DROP && Math.max(...t.runs) < Math.min(...b.runs))
      fresh.push(`${name(page)}, ${device}: speed ${b.performance} → ${t.performance}, down ${b.performance - t.performance} points.`);
    if (!s.base && t.performance < FLOOR[device])
      fresh.push(`${name(page)}, ${device}: speed ${t.performance} on a new page (aim for ${FLOOR[device]} or more).`);
    if (device === "phone" && b && t.bytes.total > b.bytes.total * 1.25 && t.bytes.total - b.bytes.total > 250e3)
      fresh.push(`${name(page)}: the page got heavier on phones, ${mb(b.bytes.total)} → ${mb(t.bytes.total)} (pictures ${mb(b.bytes.image)} → ${mb(t.bytes.image)}, scripts ${mb(b.bytes.script)} → ${mb(t.bytes.script)}).`);
    // Lighthouse's SEO audits, apart from the ones html.mjs already reports in plainer words.
    if (device === "phone") {
      const seo = (list) => (list ?? []).filter((f) => !COVERED.has(f.id));
      const before = new Set(seo(b?.seoFailed).map((f) => f.id));
      const now = new Set(seo(t.seoFailed).map((f) => f.id));
      const say = (f) => f.title.charAt(0).toLowerCase() + f.title.slice(1);
      for (const f of seo(t.seoFailed)) {
        const example = f.examples.length ? ` (${f.examples.map((e) => `"${e}"`).join(", ")})` : "";
        (b && before.has(f.id) ? old : fresh).push(`${name(page)}: ${say(f)}${example}.`);
      }
      for (const f of seo(b?.seoFailed)) if (!now.has(f.id)) fixed.push(`${name(page)}: ${say(f)}.`);
    }
  }
}
if (plan.pages.length && !html) unmeasured.push("the SEO/AEO checks of the HTML: no result");
for (const p of html?.pages ?? []) {
  for (const x of p.new) fresh.push(`${name(p.path)}: ${x.message}.`);
  for (const x of p.old) old.push(`${name(p.path)}: ${x.message}.`);
  for (const x of p.fixed ?? []) fixed.push(`${name(p.path)}: ${x.message}.`);
}

const marker = arg["dry-run"] ? `<!-- site-check-test:${arg.stage}:${arg.sha} -->` : `<!-- site-check:${arg.stage}:${arg.sha} -->`;
const what = arg.branch ? `\`${arg.branch}\` at ${arg.sha.slice(0, 7)}` : `main at ${arg.sha.slice(0, 7)}`;
const lines = [marker, "## SEO/AEO and speed checks", ""];
lines.push(
  `${what} on ${arg.target}, compared with production (${arg.base}). Speed and SEO are Lighthouse scores out of 100, the middle of 3 runs.`,
  "",
);
if (!plan.pages.length) {
  lines.push("This change reaches no pages, so there was nothing to measure.", "");
} else {
  lines.push("| Page | Phone speed | Desktop speed | SEO | Weight on phones |", "| --- | --- | --- | --- | --- |");
  for (const page of plan.pages) {
    const ph = find(page, "phone");
    const dt = find(page, "desktop");
    const cell = (s, key) => (s?.target?.error || !s ? "?" : pair(s.base?.error ? null : s.base?.[key], s.target[key]));
    const weight = ph && !ph.target?.error ? pair(ph.base && !ph.base.error ? mb(ph.base.bytes.total) : null, mb(ph.target.bytes.total)) : "?";
    lines.push(`| ${link(page)} | ${cell(ph, "performance")} | ${cell(dt, "performance")} | ${cell(ph, "seo")} | ${weight} |`);
  }
  lines.push("", "A → B is production → this change. A single number is a page production doesn't have yet.", "");
}

const list = (items) => items.map((i) => `- ${i}`).join("\n");
if (fresh.length) lines.push(`**New problems (${fresh.length}):**`, "", list(fresh), "");
else if (plan.pages.length) lines.push("**No new problems.**", "");
if (fixed.length) lines.push(`**Fixed compared with production (${fixed.length}):**`, "", list(fixed), "");
if (unmeasured.length) lines.push(`**Couldn't measure (${unmeasured.length}):**`, "", list(unmeasured), "");
if (old.length)
  lines.push(`<details><summary>Problems production already has (${old.length}), not counted</summary>`, "", list(old), "", "</details>", "");

const details = [];
for (const page of plan.pages)
  for (const device of ["phone", "desktop"]) {
    const s = find(page, device);
    if (!s?.target || s.target.error) continue;
    const b = s.base && !s.base.error ? s.base : null;
    details.push(
      `| ${name(page)} | ${device} | ${pair(b && ms(b.lcp), ms(s.target.lcp))} | ${pair(b && ms(b.tbt), ms(s.target.tbt))} | ${pair(b && b.cls.toFixed(2), s.target.cls.toFixed(2))} | ${pair(b && mb(b.bytes.image), mb(s.target.bytes.image))} | ${pair(b && mb(b.bytes.script), mb(s.target.bytes.script))} | ${s.target.runs.join(", ")}${b ? ` (production ${b.runs.join(", ")})` : ""} |`,
    );
  }
if (details.length || html) {
  lines.push("<details><summary>Details</summary>", "");
  if (details.length)
    lines.push(
      "| Page | Device | Largest paint | Blocking time | Layout shift | Pictures | Scripts | Speed per run |",
      "| --- | --- | --- | --- | --- | --- | --- | --- |",
      ...details,
      "",
    );
  if (html) {
    for (const p of html.pages.filter((x) => x.status === 200))
      lines.push(
        `- ${name(p.path)}: ${p.words} words in the HTML${p.baseWords != null ? ` (production ${p.baseWords})` : ""}; structured data: ${p.schema.length ? p.schema.join(", ") : "none"}${p.hidden ? "; hidden from search on purpose (noindex)" : ""}.`,
      );
    const crawlers = Object.entries(html.crawlers);
    const blocked = crawlers.filter(([, ok]) => ok === false).map(([a]) => a);
    const unknown = crawlers.some(([, ok]) => ok === null);
    lines.push(
      `- AI crawlers: ${unknown ? "couldn't read production's robots.txt." : blocked.length ? `production's robots.txt blocks ${blocked.join(", ")}.` : `production's robots.txt lets ${crawlers.map(([a]) => a).join(", ")} read the site.`}`,
      `- Links between pages: ${html.links.checked} checked${html.links.more ? ` (${html.links.more} more not checked)` : ""}.`,
    );
    if (html.robotsChanged)
      lines.push("- This change edits what crawlers may read (robots.txt or crawl headers). Previews and staging always turn crawlers away, so check that by hand.");
  }
  lines.push("", "</details>", "");
}
if (plan.more?.length)
  lines.push(`This change also reaches ${plan.more.map(name).join(", ")}. Only the first ${plan.pages.length} pages are measured.`, "");

const ships = arg["ships-file"] && existsSync(arg["ships-file"]) ? readFileSync(arg["ships-file"], "utf8").trim() : "";
if (arg["dry-run"]) {
  lines.push("This was a test run. Nothing happens next, and it doesn't count as the check for `approved` or `ship it`.");
} else if (arg.stage === "staging") {
  if (ships) lines.push("Production gets everything on staging at once. This build would ship:", "", ships, "");
  lines.push(
    fresh.length
      ? "**Next step:** comment `ship it` again to send this build to production as it is, or fix the problems first through their issues."
      : "**Next step:** comment `ship it` again to send this build to production.",
  );
} else if (arg.command === "ship it") {
  lines.push(
    `**Next step:** comment \`ship it\` again to merge this, build it and send it straight to production${fresh.length ? " as it is, or fix the problems first (a new push gets checked again)" : ""}.`,
  );
} else if (fresh.length && arg.fix && !arg["ai-skip"]) {
  lines.push(
    `**Next step:** Claude is fixing the new problems on \`${arg.branch}\` and will post a new report here. Comment \`approved\` again after that report to merge it. To merge it as it is instead, remove the label \`ai-fix-checks\` and comment \`approved\` again.`,
  );
} else if (fresh.length) {
  lines.push(
    "**Next step:** fix them on the branch (a new push gets checked again), or comment `approved` again to merge it as it is and put it on staging.",
  );
} else {
  lines.push("**Next step:** comment `approved` again to merge this into main and put it on staging.");
}

writeFileSync(arg.out, lines.join("\n") + "\n");
console.log(fresh.length);
