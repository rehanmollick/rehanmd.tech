// Work, shown at the top of the Line where the track ends: what I'm doing now,
// then what came before.
//
// One folder per role in public/work/<id>/, picked up automatically:
//   work.md                          frontmatter, see below
//   logo.svg | logo.png | logo.webp  square mark, 512x512
//   shot.webp | shot.jpg | shot.png  the site's front page, 1440x900 (16:10)
// A missing logo becomes a monogram and a missing shot a typeset card, so a
// folder with only work.md still renders.
//
// work.md frontmatter:
//   name, role, line      line is one short sentence, at most
//   href                  optional; hrefLabel defaults to the bare domain
//   start: 2025-09        YYYY-MM
//   end: 2025-12          leave out while it is still going (current)
//   order: 1              current items sort by this, then newest first
//   open: true            the freelance invitation (email, no picture)
//   side: true            current, but on the side
//   gig: {name, line, when, stats}  freelance only: the last gig, no client name
//   hidden: true          keep the folder but leave it off the site
//
// Copy stays short on purpose: GitHub and LinkedIn carry the long versions.

import fs from "fs";
import path from "path";
import matter from "gray-matter";

import { WORK_EMAIL, type WorkData, type WorkGig, type WorkItem } from "./workShared";

export { WORK_EMAIL, DEFAULT_WORK_VARIANT, parseWorkVariant } from "./workShared";
export type { WorkData, WorkItem, WorkVariant } from "./workShared";

const WORK_DIR = path.join(process.cwd(), "public", "work");
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function firstExisting(id: string, base: string, exts: string[]): string | null {
  for (const ext of exts) {
    if (fs.existsSync(path.join(WORK_DIR, id, `${base}.${ext}`))) {
      return `/work/${id}/${base}.${ext}`;
    }
  }
  return null;
}

function ym(v: unknown): string | null {
  if (v instanceof Date) return v.toISOString().slice(0, 7);
  if (typeof v === "string" && /^\d{4}-\d{2}/.test(v)) return v.slice(0, 7);
  if (typeof v === "number") return String(v);
  return null;
}

function month(v: string): string {
  const [y, m] = v.split("-");
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}

function period(start: string, end: string | null): string {
  if (!end) return `SINCE ${month(start)}`;
  const [sm, sy] = month(start).split(" ");
  const [em, ey] = month(end).split(" ");
  return sy === ey ? `${sm} TO ${em} ${ey}` : `${month(start)} TO ${month(end)}`;
}

function bareDomain(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

function readGig(v: unknown): WorkGig | null {
  if (!v || typeof v !== "object") return null;
  const g = v as Record<string, unknown>;
  if (!g.name) return null;
  return {
    name: String(g.name),
    line: String(g.line ?? ""),
    when: String(g.when ?? ""),
    stats: Array.isArray(g.stats) ? g.stats.map(String) : [],
  };
}

interface Read extends WorkItem {
  order: number;
}

function readOne(id: string): Read | null {
  const file = path.join(WORK_DIR, id, "work.md");
  if (!fs.existsSync(file)) return null;
  const fm = matter(fs.readFileSync(file, "utf8")).data as Record<string, unknown>;
  if (fm.hidden === true) return null;

  const start = ym(fm.start);
  if (!fm.name || !start) {
    console.warn(`[work] ${id}/work.md needs name and start; skipped.`);
    return null;
  }
  const end = ym(fm.end);
  const open = fm.open === true;
  const href = open ? `mailto:${WORK_EMAIL}` : typeof fm.href === "string" ? fm.href : null;
  const hrefLabel = open
    ? WORK_EMAIL
    : typeof fm.hrefLabel === "string"
      ? fm.hrefLabel
      : href
        ? bareDomain(href)
        : null;

  return {
    id,
    name: String(fm.name),
    role: String(fm.role ?? ""),
    line: String(fm.line ?? ""),
    href,
    hrefLabel,
    start,
    end,
    since: month(start),
    period: period(start, end),
    open,
    side: fm.side === true,
    gig: readGig(fm.gig),
    logo: firstExisting(id, "logo", ["svg", "png", "webp"]),
    shot: firstExisting(id, "shot", ["webp", "jpg", "png"]),
    order: typeof fm.order === "number" ? fm.order : 99,
  };
}

export function getWork(): WorkData {
  if (!fs.existsSync(WORK_DIR)) return { current: [], past: [] };
  const all = fs
    .readdirSync(WORK_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => readOne(d.name))
    .filter((x): x is Read => x !== null);

  const strip = (r: Read): WorkItem => {
    const { order, ...item } = r;
    void order;
    return item;
  };
  const current = all
    .filter((x) => !x.end)
    .sort((a, b) => a.order - b.order || b.start.localeCompare(a.start))
    .map(strip);
  const past = all
    .filter((x) => x.end)
    .sort((a, b) => (b.end as string).localeCompare(a.end as string))
    .map(strip);
  return { current, past };
}
