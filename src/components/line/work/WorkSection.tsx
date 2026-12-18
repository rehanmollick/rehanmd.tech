"use client";

// Top of the Line: what I'm working on now, then what came before, on the
// cork board (WorkCase). More current roles than the board has room for and it
// hands over to the route map (WorkRoute), which takes any number. Both render
// the invisible anchor the metro line is drawn from.

import type { WorkData } from "@/lib/workShared";
import WorkCase from "./WorkCase";
import "./work.css";

export default function WorkSection({ work }: { work: WorkData }) {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <h3 id="work-title" className="sr-only">
        Where I work now, and before
      </h3>
      <WorkCase work={work} />
    </section>
  );
}
