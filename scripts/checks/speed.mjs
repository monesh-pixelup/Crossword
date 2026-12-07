// Lighthouse runs for one page on one device, for the Site checks workflow (.github/workflows/site-checks.yml).
//
//   node scripts/checks/speed.mjs --page /pricing --device phone|desktop --target <url> --base <url> --runs 3 --out <file>
//
// Runs the Lighthouse CLI ($LIGHTHOUSE) on the page at the target (a preview or staging) and at the base
// (production), taking turns so both see the same network, and writes the middle run of each by performance score.
// A page production doesn't have yet is measured on the target only.
import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs, promisify } from "node:util";

const { values: arg } = parseArgs({
  options: {
    page: { type: "string" },
    device: { type: "string" },
    target: { type: "string" },
    base: { type: "string" },
    runs: { type: "string", default: "3" },
    out: { type: "string" },
  },
});
const runs = Number(arg.runs);
const lighthouse = process.env.LIGHTHOUSE ?? "lighthouse";
const chromeFlags = `--headless=new --no-sandbox ${process.env.CHROME_EXTRA_FLAGS ?? ""}`.trim();
const dir = mkdtempSync(join(tmpdir(), "speed-"));
// Previews and staging turn crawlers away on purpose, so these audits would fail there and never on production.
const CRAWL = new Set(["is-crawlable", "robots-txt"]);

const status = async (url) => {
  try {
    const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(30_000) });
    return res.status;
  } catch {
    return 0;
  }
};

const summary = (r) => {
  const a = r.audits;
  const n = (id) => a[id]?.numericValue ?? null;
  const bytes = {};
  for (const item of a["resource-summary"]?.details?.items ?? []) bytes[item.resourceType] = item.transferSize;
  // SEO score without the crawl audits, so a preview and production compare like for like.
  let got = 0;
  let of = 0;
  const failed = [];
  for (const ref of r.categories.seo.auditRefs) {
    const audit = a[ref.id];
    if (!audit || CRAWL.has(ref.id) || audit.scoreDisplayMode !== "binary") continue;
    got += ref.weight * audit.score;
    of += ref.weight;
    if (audit.score === 0) {
      const items = audit.details?.items ?? [];
      const examples = [...new Set(items.map((i) => String(i.text ?? i.node?.snippet ?? i.href ?? i.url ?? "").slice(0, 80)))]
        .filter(Boolean)
        .slice(0, 3);
      failed.push({ id: ref.id, title: audit.title, count: items.length, examples });
    }
  }
  return {
    performance: Math.round(r.categories.performance.score * 100),
    seo: of ? Math.round((100 * got) / of) : null,
    fcp: n("first-contentful-paint"),
    lcp: n("largest-contentful-paint"),
    tbt: n("total-blocking-time"),
    cls: n("cumulative-layout-shift"),
    si: n("speed-index"),
    bytes: {
      total: bytes.total ?? null,
      image: bytes.image ?? null,
      script: bytes.script ?? null,
      font: bytes.font ?? null,
      stylesheet: bytes.stylesheet ?? null,
      document: bytes.document ?? null,
    },
    seoFailed: failed,
  };
};

let count = 0;
const once = async (url) => {
  const out = join(dir, `${++count}.json`);
  const args = [
    url,
    "--output=json",
    `--output-path=${out}`,
    "--only-categories=performance,seo",
    `--chrome-flags=${chromeFlags}`,
    "--max-wait-for-load=60000",
    "--quiet",
  ];
  if (arg.device === "desktop") args.push("--preset=desktop");
  try {
    await promisify(execFile)(lighthouse, args, { timeout: 240_000, maxBuffer: 1 << 26 });
    const report = JSON.parse(readFileSync(out, "utf8"));
    if (report.runtimeError) return { error: report.runtimeError.message ?? report.runtimeError.code };
    return summary(report);
  } catch (e) {
    return { error: String(e.stderr || e.message).trim().split("\n").slice(-1)[0].slice(0, 200) };
  }
};

const middle = (list) => {
  const ok = list.filter((x) => !x.error).sort((x, y) => x.performance - y.performance);
  if (!ok.length) return { error: list[0]?.error ?? "no runs" };
  return { ...ok[Math.floor((ok.length - 1) / 2)], runs: ok.map((x) => x.performance) };
};

const targetUrl = arg.target + arg.page;
const baseUrl = arg.base + arg.page;
const result = { page: arg.page, device: arg.device, target: null, base: null };
const targetStatus = await status(targetUrl);
if (targetStatus !== 200) {
  result.target = { error: `HTTP ${targetStatus || "no answer"}` };
} else {
  const hasBase = (await status(baseUrl)) === 200;
  const t = [];
  const b = [];
  for (let i = 0; i < runs; i++) {
    if (i % 2 === 0) {
      t.push(await once(targetUrl));
      if (hasBase) b.push(await once(baseUrl));
    } else {
      if (hasBase) b.push(await once(baseUrl));
      t.push(await once(targetUrl));
    }
  }
  result.target = middle(t);
  result.base = hasBase ? middle(b) : null;
}
writeFileSync(arg.out, JSON.stringify(result, null, 1) + "\n");
console.log(
  `${arg.page} ${arg.device}: ${result.target?.error ?? result.target?.runs?.join(", ")} vs ${result.base ? (result.base.error ?? result.base.runs.join(", ")) : "new page"}`,
);
