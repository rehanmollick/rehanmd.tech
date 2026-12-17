"use client";

// Top of the Line: what I'm working on now. Three interchangeable designs,
// picked with ?work=a|b|c (default in src/lib/workShared.ts) so they can be
// compared live on the preview.
//   a  interchange: four coloured lines branch off where the Orange Line ends
//   b  platform posters: four wheatpasted bills, freelance as a tear-off flyer
//   c  ticket stubs: four tickets fanned out, freelance as an open return
// Each variant renders the invisible anchor the metro line is drawn from.

import type { WorkItem, WorkVariant } from "@/lib/workShared";
import WorkInterchange from "./WorkInterchange";
import WorkPosters from "./WorkPosters";
import WorkTickets from "./WorkTickets";
import "./work.css";

export default function WorkSection({ items, variant }: { items: WorkItem[]; variant: WorkVariant }) {
  return (
    <section id="work" className={`work work-${variant}`} aria-labelledby="work-title" data-variant={variant}>
      <h3 id="work-title" className="sr-only">
        What I&apos;m working on now
      </h3>
      {variant === "a" && <WorkInterchange items={items} />}
      {variant === "b" && <WorkPosters items={items} />}
      {variant === "c" && <WorkTickets items={items} />}
    </section>
  );
}
