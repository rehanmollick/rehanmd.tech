// About bulletin config. Editable text + photos live in:
//
//   public/about/about.md          (frontmatter — bio, widgets, facts, photos)
//   public/about/<image files>     (referenced from `photos:` by filename)
//
// Workflow: edit aboutEdit.md (repo root — kept out of public/ so it never
// ships to the live site) as a freeform dump pad, then ask "polish my about" —
// the assistant cleans the dump and rewrites about.md.

import fs from "fs";
import path from "path";
import matter from "gray-matter";

const ABOUT_FILE = path.join(process.cwd(), "public/about/about.md");

export interface AboutWidget {
  label: string;
  big: string;
  small?: string;
  equalizerBars?: number;
}

export interface AboutPhoto {
  src: string | null;
  caption: string;
}

export interface AboutHeader {
  bulletinChip: string;
  authority: string;
  closeLabel: string;
}

export interface AboutFooter {
  left: string;
  stamp: string;
  right: string;
}

export interface AboutTech {
  philosophy: string;
  shipped: string[];
}

export interface AboutAfk {
  thesis: string;
  activities: string[];
  gym: string;
}

export interface AboutConfig {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  tagline: string;
  bio: string;
  tech: AboutTech;
  afk: AboutAfk;
  widgets: {
    /** Optional: the work section on the Line covers current work now. */
    currentProject?: AboutWidget;
    nowPlaying: AboutWidget;
    obsessed: AboutWidget;
    win: AboutWidget;
  };
  photos: AboutPhoto[];
  factsLabel: string;
  facts: string[];
  footer: AboutFooter;
  header: AboutHeader;
}

interface PhotoFrontmatter {
  src?: string | null;
  caption?: string;
}

function readFrontmatter(): Record<string, unknown> {
  if (!fs.existsSync(ABOUT_FILE)) return {};
  const raw = fs.readFileSync(ABOUT_FILE, "utf8");
  return matter(raw).data;
}

function parseTech(input: unknown): AboutTech {
  if (input && typeof input === "object" && !Array.isArray(input)) {
    const t = input as { philosophy?: unknown; shipped?: unknown };
    return {
      philosophy: String(t.philosophy || ""),
      shipped: Array.isArray(t.shipped) ? (t.shipped as string[]) : [],
    };
  }
  if (typeof input === "string") {
    return { philosophy: input, shipped: [] };
  }
  return { philosophy: "", shipped: [] };
}

function parseAfk(input: unknown): AboutAfk {
  if (input && typeof input === "object" && !Array.isArray(input)) {
    const a = input as {
      thesis?: unknown;
      activities?: unknown;
      gym?: unknown;
    };
    return {
      thesis: String(a.thesis || ""),
      activities: Array.isArray(a.activities) ? (a.activities as string[]) : [],
      gym: String(a.gym || ""),
    };
  }
  if (typeof input === "string") {
    return { thesis: input, activities: [], gym: "" };
  }
  return { thesis: "", activities: [], gym: "" };
}

function buildConfig(): AboutConfig {
  const fm = readFrontmatter() as Record<string, unknown>;
  const photosIn = (fm.photos as PhotoFrontmatter[]) || [];

  return {
    eyebrow: String(fm.eyebrow || "PASSENGER PROFILE"),
    titleLine1: String(fm.titleLine1 || "Md Rehan"),
    titleLine2: String(fm.titleLine2 || "Mollick"),
    tagline: String(fm.tagline || ""),
    bio: String(fm.bio || ""),
    tech: parseTech(fm.tech),
    afk: parseAfk(fm.afk),
    widgets: (fm.widgets as AboutConfig["widgets"]) || {
      nowPlaying: { label: "♫ NOW PLAYING", big: "", equalizerBars: 7 },
      obsessed: { label: "★ CURRENTLY OBSESSED WITH", big: "" },
      win: { label: "▣ RECENT WIN", big: "" },
    },
    photos: photosIn.map((p) => ({
      src: p.src ? (p.src.startsWith("/") ? p.src : `/about/${p.src}`) : null,
      caption: String(p.caption || ""),
    })),
    factsLabel: String(fm.factsLabel || "▸ FIELD NOTES"),
    facts: (fm.facts as string[]) || [],
    footer: (fm.footer as AboutFooter) || {
      left: "",
      stamp: "",
      right: "",
    },
    header: (fm.header as AboutHeader) || {
      bulletinChip: "BULLETIN №07",
      authority: "◉ ORANGE LINE TRANSIT AUTHORITY",
      closeLabel: "✕ CLOSE [ESC]",
    },
  };
}

// Read fresh from disk on each call. Cheap (single small file) and means
// edits to public/about/about.md show up without a dev-server restart.
export async function getAboutConfig(): Promise<AboutConfig> {
  return buildConfig();
}
