// Shared plain-English copy for the three "what's next" options. The words
// stay plain on purpose: the theme lives in the objects, not the wording.

export const HEADLINE = "Looking for a startup to join.";

export const SUBHEAD =
  "Early-stage, engineering or founding. I also just want to meet more people who build things.";

export interface NextItem {
  title: string;
  status: "LOOKING" | "IN PROGRESS" | "OPEN";
  body: string;
}

export const ITEMS: NextItem[] = [
  {
    title: "Startup roles",
    status: "LOOKING",
    body: "Early-stage team, engineering or founding. Happy to talk even if there's no role yet.",
  },
  {
    title: "Freelance app dev",
    status: "IN PROGRESS",
    body: "Currently building an app for a client. Taking on the next one after this.",
  },
  {
    title: "UGC video",
    status: "OPEN",
    body: "Made some for a friend's tutoring company. Open to doing more.",
  },
];

export const EMAIL = "rehanmollick07@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/rehanmollick";

export function copyEmail(): Promise<void> {
  if (typeof navigator === "undefined" || !navigator.clipboard) return Promise.resolve();
  return navigator.clipboard.writeText(EMAIL).catch(() => undefined);
}
