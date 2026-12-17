"use client";

// Top of the Line: what I'm working on now, then what came before. Three
// interchangeable designs, picked with ?work=a|b|c (default in
// lib/workShared.ts) so they can be compared live on the preview.
//   a  pinboard: front pages pinned along a red rope on a cork noticeboard,
//      one rope for now and one for before, freelance as an index card
//   b  posters: bills wheatpasted on a tiled station wall, freelance as a
//      tear-off flyer, past roles as older bills further down
//   c  departures: split-flap board, one row a role, with a platform screen
//      that shows the selected site's front page
// Each variant renders the invisible anchor the metro line is drawn from.

import type { WorkData, WorkVariant } from "@/lib/workShared";
import WorkDepartures from "./WorkDepartures";
import WorkPinboard from "./WorkPinboard";
import WorkPosters from "./WorkPosters";
import "./work.css";

export default function WorkSection({ work, variant }: { work: WorkData; variant: WorkVariant }) {
  return (
    <section id="work" className={`work work-${variant}`} aria-labelledby="work-title" data-variant={variant}>
      <h3 id="work-title" className="sr-only">
        Where I work now, and before
      </h3>
      {variant === "posters" && <WorkPosters work={work} />}
      {variant === "pinboard" && <WorkPinboard work={work} />}
      {variant === "departures" && <WorkDepartures work={work} />}
    </section>
  );
}
