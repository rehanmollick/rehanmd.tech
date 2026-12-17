// Client-safe half of the work data: types and constants the variants need in
// the browser. Reading public/work/ needs Node's fs, so that stays in work.ts.

export const WORK_EMAIL = "rehanmollick07@gmail.com";
/** Where the full history lives; every variant links it after the past roles. */
export const LINKEDIN_URL = "https://www.linkedin.com/in/rehanmollick/";

export interface WorkItem {
  id: string;
  name: string;
  role: string;
  line: string;
  href: string | null;
  hrefLabel: string | null;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, or null while it is still going. */
  end: string | null;
  /** "OCT 2026" */
  since: string;
  /** "SINCE OCT 2026", "SEP TO DEC 2025", "MAY 2023 TO MAY 2025" */
  period: string;
  /** Freelance: an open invitation rather than a role. */
  open: boolean;
  logo: string | null;
  shot: string | null;
}

export interface WorkData {
  current: WorkItem[];
  past: WorkItem[];
}

export type WorkVariant = "posters" | "pinboard" | "departures";

/** The variant shown when there is no ?work= param. */
export const DEFAULT_WORK_VARIANT: WorkVariant = "pinboard";

// ?work=a|b|c (or the names) picks the design.
const ALIASES: Record<string, WorkVariant> = {
  a: "pinboard",
  b: "posters",
  c: "departures",
  pinboard: "pinboard",
  posters: "posters",
  departures: "departures",
};

export function parseWorkVariant(v: string | string[] | undefined): WorkVariant {
  const s = (Array.isArray(v) ? v[0] : v)?.toLowerCase();
  return (s && ALIASES[s]) || DEFAULT_WORK_VARIANT;
}

