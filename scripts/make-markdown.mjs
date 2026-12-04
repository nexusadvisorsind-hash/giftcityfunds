// Builds a plain-text (Markdown) copy of every prerendered page, plus llms-full.txt,
// so AI assistants and agents can read the site without parsing HTML.
// Runs after prerender. No dependencies. Does not change any HTML page.
import fs from "node:fs";
import path from "node:path";

const DIST = path.resolve("dist");
const BASE = "https://giftcityfunds.in";
const AUTHOR = "Anup Vatyani, AMFI-registered Mutual Fund Distributor (ARN 106715)";
const NOTE = "Educational information only. Not investment, tax or legal advice. Not a recommendation to buy or sell any fund.";

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…", rarr: "→", middot: "·" };
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);

const abs = (href) => (href.startsWith("/") ? BASE + href : href);
const meta = (html, name) =>
  decode((html.match(new RegExp(`<meta[^>]+name="${name}"[^>]+content="([^"]*)"`, "i")) || [])[1] || "");

// Inline conversion: links, bold, italics, then drop all other tags.
function inline(s) {
  return decode(
    s
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
        const t = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        if (!t) return "";
        if (href.startsWith("#") || href.startsWith("javascript")) return ` ${t} `;
        return ` [${t}](${abs(href)}) `;
      })
      .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => (t.trim() ? `**${t.trim()}**` : ""))
      .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => (t.trim() ? `*${t.trim()}*` : ""))
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/[ \t\r\n]+/g, " ")
    .replace(/ ([.,;:!?)\]])/g, "$1")
    .replace(/([(\[]) /g, "$1")
    .trim();
}

function table(t) {
  const cap = (t.match(/<caption[^>]*>([\s\S]*?)<\/caption>/i) || [])[1];
  const rows = [...t.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((r) =>
    [...r[1].matchAll(/<(th|td)[^>]*>([\s\S]*?)<\/\1>/gi)].map((c) => inline(c[2]).replace(/\|/g, "/"))
  ).filter((r) => r.length);
  if (!rows.length) return "";
  const n = Math.max(...rows.map((r) => r.length));
  const pad = (r) => [...r, ...Array(n - r.length).fill("")];
  const out = [`| ${pad(rows[0]).join(" | ")} |`, `| ${Array(n).fill("---").join(" | ")} |`, ...rows.slice(1).map((r) => `| ${pad(r).join(" | ")} |`)];
  return `\n\n${cap ? inline(cap) + "\n\n" : ""}${out.join("\n")}\n\n`;
}

function toMarkdown(main) {
  let s = main
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|svg|noscript|button|form|select|textarea|template)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<nav\b[\s\S]*?<\/nav>/gi, "")
    // Mobile-only duplicates of tables (the table itself is kept)
    .replace(/<ul\b[^>]*class="[^"]*\bsm:hidden\b[^"]*"[^>]*>[\s\S]*?<\/ul>/gi, "")
    .replace(/<img\b[^>]*>/gi, "")
    .replace(/<input\b[^>]*>/gi, "");
  s = s.replace(/<table\b[\s\S]*?<\/table>/gi, (t) => `\u0000${Buffer.from(table(t)).toString("base64")}\u0000`);
  s = s
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, l, t) => `\n\n${"#".repeat(Number(l))} ${inline(t)}\n\n`)
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `\n- ${inline(t.replace(/<\/?(p|div)[^>]*>/gi, " "))}`)
    .replace(/<(p|summary|figcaption|dt|dd|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => `\n\n${inline(t)}\n\n`)
    .replace(/<\/?(div|section|article|aside|header|footer|figure|ul|ol|dl|details|main)\b[^>]*>/gi, "\n");
  s = inline2(s);
  s = s.replace(/\u0000([^\u0000]*)\u0000/g, (_, b) => Buffer.from(b, "base64").toString());
  return s.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

// Inline pass that keeps line breaks (used on the block-level result).
function inline2(s) {
  return s
    .split("\n")
    .map((line) => (line.startsWith("#") || line.startsWith("- ") ? line : inline(line)))
    .join("\n");
}

const sitemap = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const docs = [];

for (const url of urls) {
  const route = url.replace(BASE, "").replace(/\/$/, "") || "/";
  const htmlFile = route === "/" ? path.join(DIST, "index.html") : path.join(DIST, route, "index.html");
  if (!fs.existsSync(htmlFile)) continue;
  const html = fs.readFileSync(htmlFile, "utf8");
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) continue;
  const main = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i) || [])[1];
  if (!main) continue;
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "").trim();
  const body = toMarkdown(main);
  const md = [
    "---",
    `title: ${JSON.stringify(title)}`,
    `url: ${url.replace(/\/$/, "") || BASE}`,
    `description: ${JSON.stringify(meta(html, "description"))}`,
    `author: ${JSON.stringify(AUTHOR)}`,
    "---",
    "",
    body,
    "",
    "---",
    `Source page: ${url.replace(/\/$/, "") || BASE}. ${NOTE}`,
    "",
  ].join("\n");
  const outFile = route === "/" ? path.join(DIST, "index.md") : path.join(DIST, `${route}.md`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, md);
  docs.push({ url, title, md });
}

const head = fs.readFileSync(path.join(DIST, "llms.txt"), "utf8").split("\n## ")[0].trim();
const full = [head, "", `This file holds the full text of every page on ${BASE}, one after another.`, "", ...docs.map((d) => d.md + "\n")].join("\n");
fs.writeFileSync(path.join(DIST, "llms-full.txt"), full);
console.log(`markdown: wrote ${docs.length} .md pages and llms-full.txt (${Math.round(full.length / 1024)} KB)`);
