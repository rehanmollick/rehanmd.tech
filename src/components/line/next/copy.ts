// Plain-English copy for the TV at the top of the Line: where I work right
// now. The words stay plain on purpose: the theme lives in the object, not
// the wording.

export const BAND_LEFT = "NOW SHOWING";
export const BAND_RIGHT = "CH 12";

export const HEADLINE = "Where I work right now.";

export const SUBHEAD = "Software engineer, CS at UT Austin. Four things on the air.";

export interface WorkItem {
  title: string;
  role: string;
  // `lead` gets the filled chip; the rest are outlined.
  tone: "lead" | "line";
  body: string;
  // Shown as the small mono line under the body. Omit for no link.
  href?: string;
  hrefLabel?: string;
  since?: string;
}

export const ITEMS: WorkItem[] = [
  {
    title: "BetterCampus",
    role: "SOFTWARE ENGINEER",
    tone: "lead",
    body: "Chrome extension used by 2M+ students. 60 PRs merged so far, across the whole product.",
    href: "https://bettercampus.com",
    hrefLabel: "bettercampus.com",
    since: "SINCE OCT 2026",
  },
  {
    title: "IEX Devs",
    role: "SOFTWARE ENGINEER",
    tone: "line",
    body: "UT Austin's student-run dev agency. Building a HIPAA-compliant mobile app for a health client.",
    href: "https://iexdevs.com",
    hrefLabel: "iexdevs.com",
  },
  {
    title: "Trevlyn",
    role: "CO-FOUNDER · CTO",
    tone: "line",
    body: "Flood-risk score for any U.S. address from 6 federal datasets. I'm the only engineer.",
    href: "https://trevlyn.ai",
    hrefLabel: "trevlyn.ai",
  },
  {
    title: "Freelance",
    role: "CLIENT WORK",
    tone: "line",
    body: "Real-time Twitch chat-to-highlights tool. 1.5 s median latency, 1,000+ tests, and an eval set that took its LLM scorer's recall from 17% to 30%.",
  },
];

export const EMAIL = "rehanmollick07@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/rehanmollick";

export function copyEmail(): Promise<void> {
  if (typeof navigator === "undefined" || !navigator.clipboard) return Promise.resolve();
  return navigator.clipboard.writeText(EMAIL).catch(() => undefined);
}
