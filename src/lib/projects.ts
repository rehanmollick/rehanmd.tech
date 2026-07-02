// Project content lives in per-folder Markdown files at:
//
//   public/projects/<id>/project.md          (frontmatter)
//   public/projects/<id>/<image|video files> (slides, referenced by filename)
//
// Frontmatter shape mirrors the legacy Project interface. Slide entries are
// resolved at read-time so the rest of the app sees absolute /projects/<id>/<file>
// URLs that Next can serve as static assets.
//
// To add a new project: create `public/projects/<id>/project.md`, drop slide
// images alongside, commit. No build step, no admin, no DB.

import fs from "fs";
import path from "path";
import matter from "gray-matter";

const PROJECTS_DIR = path.join(process.cwd(), "public/projects");

export type ProjectSlide =
  | { type: "image"; src: string; alt: string; fit?: "contain" }
  | { type: "video"; src: string; poster?: string; alt?: string };

/** Terminal mock rendered in place of the media carousel (projects with no screenshots). */
export interface ProjectTerminal {
  title: string;
  lines: string[];
}

export interface TechStackEntry {
  name: string;
  reason: string;
}

export interface Project {
  id: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  dateDisplay: string;
  stationName: string;
  description: string;
  slides: ProjectSlide[];
  terminal: ProjectTerminal | null;
  liveUrl: string | null;
  repoUrl: string | null;
  context: string | null;
  techStack: TechStackEntry[];
  tags: string[];
  featured?: boolean;
}

// Frontmatter authors use shorthand; the reader normalizes into ProjectSlide.
type SlideInput =
  | string // → { type: "image", src, alt: "" }
  | {
      src?: string;
      alt?: string;
      poster?: string;
      fit?: "contain";
      type?: "image" | "video";
    };

function resolveSrc(src: string, id: string): string {
  return src.startsWith("/") ? src : `/projects/${id}/${src}`;
}

function normalizeSlide(input: SlideInput, id: string): ProjectSlide | null {
  if (typeof input === "string") {
    return { type: "image", src: resolveSrc(input, id), alt: "" };
  }
  if (!input.src) return null;
  if (input.type === "video" || /\.(mp4|webm|mov)$/i.test(input.src)) {
    return {
      type: "video",
      src: resolveSrc(input.src, id),
      alt: input.alt,
      poster: input.poster ? resolveSrc(input.poster, id) : undefined,
    };
  }
  return {
    type: "image",
    src: resolveSrc(input.src, id),
    alt: input.alt || "",
    fit: input.fit === "contain" ? "contain" : undefined,
  };
}

function parseProjectFile(id: string): Project | null {
  const filePath = path.join(PROJECTS_DIR, id, "project.md");
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data } = matter(raw);

  const dateStr =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date || "");

  const slidesIn = (data.slides ?? []) as SlideInput[];
  const slides = slidesIn
    .map((s) => normalizeSlide(s, id))
    .filter((s): s is ProjectSlide => s !== null);

  const terminalIn = data.terminal as
    | { title?: unknown; lines?: unknown }
    | undefined;
  const terminal =
    terminalIn && Array.isArray(terminalIn.lines) && terminalIn.lines.length > 0
      ? {
          title: String(terminalIn.title || ""),
          lines: terminalIn.lines.map(String),
        }
      : null;

  return {
    id,
    title: String(data.title || id),
    date: dateStr,
    dateDisplay: String(data.dateDisplay || ""),
    stationName: String(data.stationName || data.title || id),
    description: String(data.description || ""),
    slides,
    terminal,
    liveUrl: data.liveUrl || null,
    repoUrl: data.repoUrl || null,
    context: data.context || null,
    techStack: (data.techStack || []) as TechStackEntry[],
    tags: (data.tags || []) as string[],
    featured: Boolean(data.featured),
  };
}

// NaN from a missing/typo'd date would make the sort comparator unspecified
// and silently scramble the whole Line — invalid dates sink deterministically.
function safeTime(s: string): number {
  const n = Date.parse(s);
  return Number.isNaN(n) ? 0 : n;
}

/** All projects, sorted newest-first by ISO `date`. Featured project floats to top. */
export function getAllProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  const ids = fs
    .readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const projects = ids
    .map((id) => parseProjectFile(id))
    .filter((p): p is Project => p !== null);

  projects.sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return safeTime(b.date) - safeTime(a.date);
  });

  return projects;
}
