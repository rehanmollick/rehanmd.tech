// Client-safe half of the work data: types and constants the variants need in
// the browser. Reading public/work/ needs Node's fs, so that stays in work.ts.

export const WORK_EMAIL = "rehanmollick07@gmail.com";
export const GITHUB_URL = "https://github.com/rehanmollick";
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
  /** Current, but on the side rather than the day job. */
  side: boolean;
  /** Freelance: the last gig, described without naming the client. */
  gig: WorkGig | null;
  logo: string | null;
  shot: string | null;
}

export interface WorkGig {
  name: string;
  line: string;
  when: string;
  stats: string[];
}

export interface WorkData {
  current: WorkItem[];
  past: WorkItem[];
}

export type WorkVariant = "case" | "route" | "hung" | "posters" | "departures";

/** The variant shown for ?work=a and when there is no ?work= param. */
export const DEFAULT_WORK_VARIANT: WorkVariant = "case";

// ?work=a1|a2|a3 are the three pinboards, a is the pick among them,
// b posters, c departures. The names work too.
const ALIASES: Record<string, WorkVariant> = {
  a: DEFAULT_WORK_VARIANT,
  a1: "case",
  a2: "route",
  a3: "hung",
  b: "posters",
  c: "departures",
  case: "case",
  route: "route",
  hung: "hung",
  posters: "posters",
  departures: "departures",
};

export function parseWorkVariant(
  v: string | string[] | undefined,
): WorkVariant {
  const s = (Array.isArray(v) ? v[0] : v)?.toLowerCase();
  return (s && ALIASES[s]) || DEFAULT_WORK_VARIANT;
}
