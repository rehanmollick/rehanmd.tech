// Client-safe half of the work data: types and constants the variants need in
// the browser. The file lookup that needs Node's fs stays in work.ts.

export const WORK_EMAIL = "rehanmollick07@gmail.com";

export interface WorkItem {
  id: string;
  name: string;
  role: string;
  line: string;
  href: string;
  hrefLabel: string;
  since: string;
  /** Freelance: an open invitation rather than a role. */
  open?: boolean;
  /** Line colour on the interchange variant. */
  color: string;
  logo: string | null;
  shot: string | null;
  placeholder: string;
}

export type WorkVariant = "a" | "b" | "c";

/** The variant shown when there is no ?work= param. */
export const DEFAULT_WORK_VARIANT: WorkVariant = "b";

export function parseWorkVariant(v: string | string[] | undefined): WorkVariant {
  const s = Array.isArray(v) ? v[0] : v;
  return s === "a" || s === "b" || s === "c" ? s : DEFAULT_WORK_VARIANT;
}
