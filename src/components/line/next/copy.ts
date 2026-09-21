// Plain-English copy for the ad panel at the top of the Line. The words
// stay plain on purpose: the theme lives in the object, not the wording.

export const HEADLINE = "Looking for more opportunities.";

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
    status: "LOOKING",
    body: "Currently building an app for a client. Taking on the next one after this.",
  },
  {
    title: "UGC video",
    status: "LOOKING",
    body: "Made some for a friend's tutoring company. Open to doing more.",
  },
];

export const EMAIL = "rehanmollick07@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/rehanmollick";

export function copyEmail(): Promise<void> {
  if (typeof navigator === "undefined" || !navigator.clipboard) return Promise.resolve();
  return navigator.clipboard.writeText(EMAIL).catch(() => undefined);
}
