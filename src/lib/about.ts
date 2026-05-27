// About bulletin config. Editable text + photos live in:
//
//   public/about/about.md          (frontmatter — bio, widgets, facts, links)
//   public/about/<image files>     (referenced from `photos:` by filename)
//
// The world map (8 pins + rope + hometown) is geometric SVG data tied to the
// hand-drawn map's viewBox — it stays inline below since it's not expected to
// change with content edits.
//
// To update the bulletin: edit public/about/about.md. To add real photos:
// drop image files into public/about/ and set `photos[*].src` to the
// filename in the frontmatter.

import fs from "fs";
import path from "path";
import matter from "gray-matter";

const ABOUT_FILE = path.join(process.cwd(), "public/about/about.md");

export type PinAnchor = "t" | "b" | "l" | "r";

export interface AtlasPin {
  step: number;
  name: string;
  sub: string;
  svgX: number;
  svgY: number;
  leftPct: number;
  topPct: number;
  anchor: PinAnchor;
  radius: number;
  final?: boolean;
  label?: string;
}

export interface RopeSegment {
  d: string;
}

export interface RopeHop {
  from: number;
  to: number;
  d?: string;
  segments?: RopeSegment[];
}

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

export interface AboutLink {
  label: string;
  href: string;
}

export interface UsaRouteStop {
  step: number;
  eyebrow: string;
  name: string;
  sub: string;
  final?: boolean;
}

export interface UsaRoute {
  headerTitle: string;
  headerSub: string;
  stops: UsaRouteStop[];
}

export interface AboutAtlas {
  eyebrow: string;
  title: string;
  headerBullet: string;
  headerTitle: string;
  headerRight: string;
  stampTL: string[];
  stampBR: string[];
  legend: { kind: "rope" | "pin" | "terminus"; label: string }[];
  pins: AtlasPin[];
  rope: RopeHop[];
  terminusPulse: { rValues: string; opacityValues: string; dur: string };
  usaRoute: UsaRoute;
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
    currentProject: AboutWidget;
    nowPlaying: AboutWidget;
    obsessed: AboutWidget;
    win: AboutWidget;
  };
  atlas: AboutAtlas;
  photos: AboutPhoto[];
  factsLabel: string;
  facts: string[];
  footer: AboutFooter;
  header: AboutHeader;
  hometown: { name: string; svgX: number; svgY: number };
  links: AboutLink[];
}

// Atlas geometry — hand-drawn world map coordinates from the prototype.
// Not editable via about.md (would require coordinate-system understanding).
const ATLAS: AboutAtlas = {
  eyebrow: "ORIGIN · 8 STOPS · TERMINUS: AUSTIN",
  title: "From there to here.",
  headerBullet: "RM",
  headerTitle: "REHAN ATLAS",
  headerRight: "EFFECTIVE 2007 · PRESENT · ONE-WAY · 8,500 MI",
  stampTL: ["REHAN ATLAS · ED. 2026", "≈ 8,500 MI · 4 COUNTRIES"],
  stampBR: ["19 YEARS · 1 PASSENGER", "EQUIRECTANGULAR PROJECTION"],
  legend: [
    { kind: "rope", label: "RED ROPE = ROUTE" },
    { kind: "pin", label: "STOP" },
    { kind: "terminus", label: "TERMINUS ★ AUSTIN" },
  ],
  // World-map shows only the country-level journey: Origin (Dhaka), Layover
  // (Tokyo), Terminus (Austin/USA). The 6 US-internal stops live in the
  // separate `usaRoute` section below the map.
  pins: [
    { step: 1, name: "DHAKA", sub: "ORIGIN · BANGLADESH", svgX: 751, svgY: 184, leftPct: 75.1, topPct: 36.8, anchor: "b", radius: 7 },
    { step: 2, name: "TOKYO", sub: "JAPAN · 1 YEAR", svgX: 888, svgY: 151, leftPct: 88.8, topPct: 30.2, anchor: "b", radius: 7 },
    { step: 8, name: "AUSTIN, TEXAS", sub: "USA · HOME", svgX: 229, svgY: 166, leftPct: 22.9, topPct: 33.2, anchor: "b", radius: 9, final: true, label: "★ TERMINUS" },
  ],
  // Dhaka → Tokyo direct curve. Tokyo → Austin crosses the antimeridian via a
  // low Pacific arc that stays in the equatorial ocean (not the Arctic).
  rope: [
    { from: 1, to: 2, d: "M 751 184 Q 825 130 888 151" },
    { from: 2, to: 8, segments: [
      { d: "M 888 151 Q 970 220 990 280" },
      { d: "M 10 280 Q 80 250 229 166" },
    ] },
  ],
  terminusPulse: { rValues: "20;30;20", opacityValues: ".55;0;.55", dur: "2.4s" },
  usaRoute: {
    headerTitle: "USA · THE ROUTE",
    headerSub: "STOPS 03 – 08 · 6 CITIES",
    stops: [
      { step: 3, eyebrow: "03", name: "QUEENS, NYC", sub: "NEW YORK · LANDING" },
      { step: 4, eyebrow: "04", name: "MIDLAND",     sub: "MICHIGAN" },
      { step: 5, eyebrow: "05", name: "TAMPA",       sub: "FLORIDA" },
      { step: 6, eyebrow: "06", name: "GREAT BEND",  sub: "KANSAS" },
      { step: 7, eyebrow: "07", name: "DALLAS",      sub: "TEXAS · DETOUR" },
      { step: 8, eyebrow: "★ 08", name: "AUSTIN",    sub: "TX · 78712 · HOME", final: true },
    ],
  },
};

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
      currentProject: { label: "◉ CURRENTLY WORKING ON", big: "" },
      nowPlaying: { label: "♫ NOW PLAYING", big: "", equalizerBars: 7 },
      obsessed: { label: "★ CURRENTLY OBSESSED WITH", big: "" },
      win: { label: "▣ RECENT WIN", big: "" },
    },
    atlas: ATLAS,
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
    hometown: { name: "Austin, TX", svgX: 229, svgY: 166 },
    links: (fm.links as AboutLink[]) || [],
  };
}

// Read fresh from disk on each call. Cheap (single small file) and means
// edits to public/about/about.md show up without a dev-server restart.
export async function getAboutConfig(): Promise<AboutConfig> {
  return buildConfig();
}

// Back-compat export for anything still importing the constant.
export const DEFAULT_ABOUT: AboutConfig = buildConfig();
