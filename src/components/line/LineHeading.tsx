"use client";

// The Line's heading: torn cardboard and marker pen, hung on the board's red
// string. Swing it, or flip it for the stops written on the back. ProjectsSign
// is the scrap of the same cardboard that hangs under the work board, pointing
// on to the projects. Materials are renders in public/line/.

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { marker } from "./fonts";
import { useSwing } from "./swing";
import { Twine, type TwineSpec } from "./work/twine";
import "./top.css";

const NAIL: [number, number] = [324, 26];
const HANG: TwineSpec = {
  id: "hang",
  width: 5,
  knots: [
    { at: [88, 138], wrap: 2 },
    { at: NAIL, sag: 2, wrap: 1 },
    { at: [574, 134], sag: 2, wrap: 2 },
  ],
};

export default function LineHeading({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  // Half turns, always onward, so it spins the same way each time.
  const [turns, setTurns] = useState(0);
  const back = turns % 2 === 1;
  const swing = useSwing({ period: 1.9, damping: 0.75, max: 22, brush: 0.18, jolt: 0.2, nudge: 26 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.clientWidth / 660));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const flip = () => setTurns((t) => t + 1);
  return (
    <div className={`lt ${marker.variable}`}>
      <div className="lt-card" ref={ref}>
        <div className="lt-card-stage" style={{ transform: `scale(${k || 1})` }}>
          <div
            className="lt-card-swing"
            ref={swing.ref}
            {...swing.handlers}
            style={{ transformOrigin: `${NAIL[0]}px ${NAIL[1]}px` }}
          >
            <div
              className="lt-card-spin"
              style={{ transformOrigin: `${NAIL[0]}px 50%`, transform: `rotateY(${turns * 180}deg)` }}
            >
              <div className="lt-card-board is-front" onClick={flip} inert={back}>
                <h2>The Line</h2>
                <p>where I work, then stuff I built</p>
                <svg viewBox="0 0 90 120" aria-hidden>
                  <path d="M50 8c-6 26-12 58-7 98M12 72c10 12 21 24 32 36 8-15 18-29 33-41" />
                </svg>
                <button type="button" className="lt-card-flip">
                  flip me
                </button>
              </div>
              <div className="lt-card-board is-back" onClick={flip} inert={!back}>
                <ul>
                  {projects.map((p) => (
                    <li key={p.id}>
                      <a href={`#stop-${p.id}`} onClick={(e) => e.stopPropagation()}>
                        {p.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <button type="button" className="lt-card-flip">
                  flip back
                </button>
              </div>
              {k > 0 && <Twine spec={HANG} scale={k} shown pluck={0} />}
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lt-pin" src="/work/board/pin-2.webp" alt="" style={{ left: NAIL[0] - 33, top: NAIL[1] - 33 }} />
        </div>
      </div>
    </div>
  );
}

/** Under the board: on to the projects. */
export function ProjectsSign({ first }: { first?: Project }) {
  return (
    <a className={`lt-next ${marker.variable}`} href={first ? `#stop-${first.id}` : "#stations"}>
      stuff I built ↓
    </a>
  );
}
