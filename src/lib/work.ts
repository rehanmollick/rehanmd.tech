// Current work, shown at the top of the Line where the track ends.
//
// Copy stays short on purpose: GitHub and LinkedIn already carry the roles
// and the long descriptions. Here each item is a picture, a link, a role in
// a few words and at most one short line.
//
// Images live in public/work/<id>/ and are picked up automatically:
//   logo.svg | logo.png | logo.webp   square mark, 512x512, transparent
//   shot.webp | shot.jpg | shot.png   screenshot or photo, 1600x1000 (16:10)
// Anything missing falls back to that folder's labeled placeholder.svg
// (Trevlyn's shot falls back to its screenshot on the Line instead).

import fs from "fs";
import path from "path";

import { WORK_EMAIL, type WorkItem } from "./workShared";

export { WORK_EMAIL, DEFAULT_WORK_VARIANT, parseWorkVariant } from "./workShared";
export type { WorkItem, WorkVariant } from "./workShared";

type WorkSeed = Omit<WorkItem, "logo" | "shot" | "placeholder"> & {
  fallbackShot?: string;
};

const SEEDS: WorkSeed[] = [
  {
    id: "bettercampus",
    name: "BetterCampus",
    role: "Software Engineer",
    line: "Chrome extension, 2M+ students.",
    href: "https://bettercampus.com",
    hrefLabel: "bettercampus.com",
    since: "OCT 2026",
    color: "#c0392b",
  },
  {
    id: "iexdevs",
    name: "IEX Devs",
    role: "Software Engineer",
    line: "HIPAA-compliant mobile app for a health client.",
    href: "https://iexdevs.com",
    hrefLabel: "iexdevs.com",
    since: "DEC 2026",
    color: "#3f6e8c",
  },
  {
    id: "trevlyn",
    name: "Trevlyn",
    role: "Co-founder · CTO",
    line: "Flood risk for any U.S. address.",
    href: "https://trevlyn.ai",
    hrefLabel: "trevlyn.ai",
    since: "JUN 2026",
    color: "#d99a1e",
    fallbackShot: "/projects/trevlyn/landing.webp",
  },
  {
    id: "freelance",
    name: "Freelance",
    role: "Open for projects",
    line: "Taking on new paid builds.",
    href: `mailto:${WORK_EMAIL}`,
    hrefLabel: WORK_EMAIL,
    since: "NOV 2026",
    open: true,
    color: "#5f7d4a",
  },
];

const WORK_DIR = path.join(process.cwd(), "public", "work");

function firstExisting(id: string, base: string, exts: string[]): string | null {
  for (const ext of exts) {
    if (fs.existsSync(path.join(WORK_DIR, id, `${base}.${ext}`))) {
      return `/work/${id}/${base}.${ext}`;
    }
  }
  return null;
}

export function getWorkItems(): WorkItem[] {
  return SEEDS.map(({ fallbackShot, ...seed }) => ({
    ...seed,
    logo: firstExisting(seed.id, "logo", ["svg", "png", "webp"]),
    shot: firstExisting(seed.id, "shot", ["webp", "jpg", "png"]) ?? fallbackShot ?? null,
    placeholder: `/work/${seed.id}/placeholder.svg`,
  }));
}
