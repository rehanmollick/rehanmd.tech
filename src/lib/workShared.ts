// Client-safe half of the work data: types and constants the board needs in
// the browser. Reading public/work/ needs Node's fs, so that stays in work.ts.

export const WORK_EMAIL = "rehanmollick07@gmail.com";
export const GITHUB_URL = "https://github.com/rehanmollick";
/** Where the full history lives; the board links it after the past roles. */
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
