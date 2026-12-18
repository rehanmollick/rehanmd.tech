"use client";

// The Line's heading, as five different real things to choose from
// (?top=1..5, default in lib/lineTop.ts), and the matching small marker that
// hangs under the work board pointing on to the projects.
//   mosaic     station name tablet set in tile, on a glazed subway wall
//   map        folded paper map, pinned up, a pen circle round "you are here"
//   cardboard  torn cardboard and marker pen, hung on the board's red string;
//              swing it, or flip it for the stops written on the back
//   rollsign   destination window in the side of a stainless train; turn the
//              crank and the cloth roll runs through every stop
//   straps     grab straps on a pole, a letter on each; they sway with the train
// Materials are renders in public/line/.

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import type { LineTopVariant } from "@/lib/lineTop";
import { gothic, marker } from "./fonts";
import { useSwing } from "./swing";
import { Twine, type TwineSpec } from "./work/twine";
import "./top.css";

interface Props {
  variant: LineTopVariant;
  projects: Project[];
}

export default function LineHeading({ variant, projects }: Props) {
  return (
    <div className={`lt lt-${variant} ${marker.variable} ${gothic.variable}`}>
      {variant === "mosaic" && <Mosaic />}
      {variant === "map" && <PaperMap projects={projects} />}
      {variant === "cardboard" && <Cardboard projects={projects} />}
      {variant === "rollsign" && <Rollsign projects={projects} />}
      {variant === "straps" && <Straps />}
    </div>
  );
}

/* ---------- 1 · mosaic ---------- */

function Mosaic() {
  return (
    <>
      <h2 className="sr-only">The Line</h2>
      <picture>
        <source media="(max-width: 700px)" srcSet="/line/mosaic-phone.webp" width={740} height={524} />
        <img
          src="/line/mosaic.webp"
          alt="Where I work, then what I built"
          width={2360}
          height={616}
        />
      </picture>
    </>
  );
}

/* ---------- 2 · paper map ---------- */

type XY = [number, number];

interface MapPlan {
  w: number;
  h: number;
  route: XY[];
  river: string;
  park: string;
  ghosts: string[];
}

const WIDE_MAP: MapPlan = {
  w: 940,
  h: 330,
  route: [
    [66, 96],
    [66, 190],
    [124, 248],
    [330, 248],
    [470, 108],
    [640, 108],
    [740, 208],
    [872, 208],
  ],
  river: "M-20 300C90 330 190 296 300 300S440 250 520 226 640 262 730 290 880 250 960 268",
  park: "M356 34c50-22 120-12 132 8s-30 34-62 38-92 18-104-2 4-32 34-44Z",
  ghosts: ["M0 60H210L330 180V330", "M560 0V150L690 280V330", "M300 0L420 120H560L700 -20", "M0 150H60L180 270H470L620 120V0", "M760 0V110L940 290"],
};

const PHONE_MAP: MapPlan = {
  w: 350,
  h: 470,
  route: [
    [52, 46],
    [52, 120],
    [104, 172],
    [250, 172],
    [290, 212],
    [290, 262],
    [240, 312],
    [110, 312],
    [60, 362],
    [60, 430],
    [250, 430],
  ],
  river: "M-10 226C50 190 110 262 176 222S290 250 360 196",
  park: "M232 300c40-18 92-6 98 22s-18 60-54 58-70-14-72-38 6-32 28-42Z",
  ghosts: ["M0 90H130L250 -30", "M280 0V130L360 210", "M0 270H90L270 450V480", "M130 480V400L310 220"],
};

/** Points evenly spaced along the route, with which way it runs at each. */
function placeStops(route: XY[], n: number) {
  const legs = route.slice(1).map((b, i) => {
    const a = route[i];
    return { a, b, len: Math.hypot(b[0] - a[0], b[1] - a[1]) };
  });
  const total = legs.reduce((s, l) => s + l.len, 0);
  return Array.from({ length: n }, (_, i) => {
    let d = (total * i) / Math.max(1, n - 1);
    let leg = legs[0];
    for (leg of legs) {
      if (d <= leg.len + 0.01) break;
      d -= leg.len;
    }
    const t = Math.min(1, d / leg.len);
    const level = Math.abs(leg.b[1] - leg.a[1]) < 1;
    return {
      x: leg.a[0] + (leg.b[0] - leg.a[0]) * t,
      y: leg.a[1] + (leg.b[1] - leg.a[1]) * t,
      level,
      back: leg.b[0] < leg.a[0],
      rising: !level && (leg.b[1] - leg.a[1]) * (leg.b[0] - leg.a[0]) < 0,
    };
  });
}

function PaperMap({ projects }: { projects: Project[] }) {
  return (
    <div className="lt-map-sheet">
      <div className="lt-map-cover">
        <h2>The Line</h2>
        <p>Where I work, then what I built</p>
        <span className="lt-map-fig">Map and guide</span>
      </div>
      <MapArt plan={WIDE_MAP} projects={projects} className="is-wide" />
      <MapArt plan={PHONE_MAP} projects={projects} className="is-phone" />
      <span className="lt-map-folds" aria-hidden />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="lt-pin l" src="/work/board/pin-2.webp" alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="lt-pin r" src="/work/board/pin-3.webp" alt="" />
    </div>
  );
}

function MapArt({ plan, projects, className }: { plan: MapPlan; projects: Project[]; className: string }) {
  const stops = placeStops(plan.route, projects.length + 1);
  const line = plan.route.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");
  let run = 0;
  return (
    <svg className={`lt-map-art ${className}`} viewBox={`0 0 ${plan.w} ${plan.h}`} role="group" aria-label="Map of the stops">
      <path className="park" d={plan.park} />
      <path className="river" d={plan.river} />
      {plan.ghosts.map((g, i) => (
        <path key={g} className={`ghost g${i % 3}`} d={g} />
      ))}
      <path className="route-edge" d={line} />
      <path className="route" d={line} />
      {stops.map((s, i) => {
        const name = i === 0 ? "Work" : projects[i - 1].title;
        // Names sit beside a climbing line, and take turns above and below a
        // level one.
        run = s.level ? run + 1 : 0;
        const above = run % 2 === (s.back ? 1 : 0);
        const spills = s.x + 14 + name.length * 8.2 > plan.w;
        const label = s.level
          ? { x: s.x, y: s.y + (above ? -15 : 25), textAnchor: "middle" as const }
          : spills
            ? { x: s.x - 14, y: s.y + (s.rising ? -4 : 13), textAnchor: "end" as const }
            : { x: s.x + 14, y: s.y + (s.rising ? 14 : -5), textAnchor: "start" as const };
        return (
          <a key={i} href={i === 0 ? "#work" : `#stop-${projects[i - 1].id}`}>
            <circle className="hit" cx={s.x} cy={s.y} r={17} />
            <circle className={i === 0 ? "stop is-work" : "stop"} cx={s.x} cy={s.y} r={i === 0 ? 9.5 : 6.5} />
            <text {...label} className={i === 0 ? "is-work" : undefined}>
              {name}
            </text>
          </a>
        );
      })}
      {/* Somebody has been at it with a red pen. */}
      <g className="pen" aria-hidden>
        <path d={`M${stops[0].x + 34} ${stops[0].y - 25}c-40-12-72-2-72 22s40 36 84 31 62-30 42-46-58-18-82-11`} />
        <text x={stops[0].x + 98} y={stops[0].y - 12} transform={`rotate(-5 ${stops[0].x + 98} ${stops[0].y - 12})`}>
          you are here
        </text>
      </g>
    </svg>
  );
}

/* ---------- 3 · cardboard ---------- */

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

function Cardboard({ projects }: { projects: Project[] }) {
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
  );
}

/* ---------- 5 · straps ---------- */

function Straps() {
  return (
    <div className="lt-straps">
      <h2 className="sr-only">The Line</h2>
      <span className="lt-pole" aria-hidden />
      <div className="lt-strap-row">
        {"THE".split("").map((c, i) => (
          <Strap key={i} letter={c} i={i} />
        ))}
        <StrapNote />
        {"LINE".split("").map((c, i) => (
          <Strap key={i + 4} letter={c} i={i + 4} />
        ))}
      </div>
    </div>
  );
}

function Strap({ letter, i }: { letter: string; i: number }) {
  // No two hang quite alike, so they drift out of step.
  const swing = useSwing({
    period: 1.15 + ((i * 37) % 11) * 0.022,
    damping: 0.8 + (i % 3) * 0.1,
    max: 64,
    jolt: 1.05 + ((i * 5) % 4) * 0.12,
    nudge: 46 + ((i * 13) % 5) * 6,
  });
  return (
    <div className="lt-strap" ref={swing.ref} {...swing.handlers} aria-hidden>
      <span>{letter}</span>
    </div>
  );
}

function StrapNote() {
  const swing = useSwing({ period: 1.45, damping: 0.9, max: 50, jolt: 0.75, nudge: 34 });
  return (
    <div className="lt-strap-note" ref={swing.ref} {...swing.handlers}>
      <p>where I work, then stuff I built</p>
    </div>
  );
}

/* ---------- 4 · rollsign ---------- */

function Rollsign({ projects }: { projects: Project[] }) {
  const [at, setAt] = useState(0);
  const rows = [
    { big: "The Line", small: ["Where I work,", "then what I built"], href: "#work" },
    ...projects.map((p, i) => ({
      big: p.title,
      small: [`Stop ${i + 1} of ${projects.length}`, "Go there ↓"],
      href: `#stop-${p.id}`,
    })),
  ];
  // The crank only ever turns forward; the roll winds back at the end.
  const crank = () => setAt((n) => n + 1);
  const row = at % rows.length;
  return (
    <div className="lt-car">
      <div className="lt-window">
        <div className="lt-roll" style={{ ["--row" as string]: row }}>
          {rows.map((r, i) => {
            const Big = i === 0 ? "h2" : "span";
            return (
              <a key={r.big} href={r.href} tabIndex={i === row ? 0 : -1} aria-hidden={i !== row}>
                <Big
                  className="lt-roll-big"
                  style={{ ["--fit" as string]: Math.min(1, 12.5 / r.big.length) }}
                >{r.big}</Big>
                <span className="lt-roll-small">
                  <span>{r.small[0]}</span>
                  <span>{r.small[1]}</span>
                </span>
              </a>
            );
          })}
        </div>
        <span className="lt-glass" aria-hidden />
      </div>
      <button type="button" className="lt-crank" onClick={crank} aria-label="Turn the crank to see the next stop">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/line/crank.webp" alt="" style={{ transform: `rotate(${at * 360}deg)` }} />
      </button>
    </div>
  );
}

/* ---------- under the board ---------- */

export function ProjectsSign({ variant, first }: { variant: LineTopVariant; first?: Project }) {
  const href = first ? `#stop-${first.id}` : "#stations";
  return (
    <a className={`lt-next is-${variant === "straps" ? "cardboard" : variant} ${marker.variable} ${gothic.variable}`} href={href}>
      {variant === "mosaic" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/line/mosaic-plaque.webp" alt="Projects, below" width={520} height={168} />
      )}
      {variant === "map" && (
        <span className="lt-next-in">
          <b>Projects</b>
          <span>next stop: {first?.title} ↓</span>
        </span>
      )}
      {(variant === "cardboard" || variant === "straps") && <span className="lt-next-in">stuff I built ↓</span>}
      {variant === "rollsign" && <span className="lt-next-in">Projects ↓</span>}
    </a>
  );
}
