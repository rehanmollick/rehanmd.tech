"use client";

// Top of the Line: what I'm working on now, then what came before. Five
// designs, picked with ?work= (default in lib/workShared.ts) so they can be
// compared live on the preview:
//   a1  case board: one red string that lassos the two current jobs, loops
//       out to Trevlyn, zigzags back through past roles and runs on past the
//       freelance gig to a tear-off flyer
//   a2  route map: the yarn pinned as an Orange Line route, roles as stops,
//       dates on station signs, a dashed extension to the next stop
//   a3  hung line: big front-page prints clipped to swagged red string in a
//       glass station notice case, freelance as an OPEN sign on a nail
//   b   posters: wheatpasted bills on a tiled wall
//   c   departures: split-flap board with a platform screen
//   a   whichever of a1..a3 is the pick
// Each variant renders the invisible anchor the metro line is drawn from.

import type { WorkData, WorkVariant } from "@/lib/workShared";
import WorkCase from "./WorkCase";
import WorkDepartures from "./WorkDepartures";
import WorkHung from "./WorkHung";
import WorkPosters from "./WorkPosters";
import WorkRoute from "./WorkRoute";
import "./work.css";
import "./pinboards.css";

export default function WorkSection({
  work,
  variant,
}: {
  work: WorkData;
  variant: WorkVariant;
}) {
  return (
    <section
      id="work"
      className={`work work-${variant}`}
      aria-labelledby="work-title"
      data-variant={variant}
    >
      <h3 id="work-title" className="sr-only">
        Where I work now, and before
      </h3>
      {variant === "case" && <WorkCase work={work} />}
      {variant === "route" && <WorkRoute work={work} />}
      {variant === "hung" && <WorkHung work={work} />}
      {variant === "posters" && <WorkPosters work={work} />}
      {variant === "departures" && <WorkDepartures work={work} />}
    </section>
  );
}
