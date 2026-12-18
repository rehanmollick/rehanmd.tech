"use client";

// Route map, the fallback when there are more roles than the case board holds.
// The yarn is the Orange Line: pinned across the cork the
// way a metro map draws a route, level runs and 45 degree jogs, a small brass
// pin at every bend. Each role is a stop. Its node is the Line's own station
// marker, and the node is the pin holding the role's panel to the board. The
// dates sit on station signs, the same signs the projects use further down.
//
// Oldest on the left, newest on the right. The route starts in a dashed spur
// from LinkedIn (everything earlier) and ends in a dashed extension to the
// next stop: your project. Panels alternate above and below the line, like
// station names on a map. Phones: the route runs down the left edge, newest
// first, like the Line itself.

import { useMemo, useRef } from "react";
import type { WorkData, WorkItem } from "@/lib/workShared";
import { LINKEDIN_URL, WORK_EMAIL } from "@/lib/workShared";
import {
  LineAnchor,
  WorkLogo,
  WorkShot,
  linkProps,
  useCopyEmail,
} from "./WorkShared";
import { Yarn, routePath, usePins, type Pt, type Strand } from "./yarn";

// Each stop sits a little off the level so the route jogs between them.
const JOGS = [8, -16, 14, -10, 20, -6, 12, -14];

/** "OCT 2026" -> station sign text. */
function signText(it: WorkItem) {
  if (it.open) return "NEXT STOP";
  return it.end ? it.period.replace(/^SINCE /, "") : it.since;
}

export default function WorkRoute({ work }: { work: WorkData }) {
  const items = useMemo(() => {
    const past = [...work.past].reverse();
    const now = work.current
      .filter((x) => !x.open)
      .sort((a, b) => a.start.localeCompare(b.start));
    const open = work.current.filter((x) => x.open);
    return [...past, ...now, ...open];
  }, [work]);

  const mapRef = useRef<HTMLDivElement>(null);
  const geo = usePins(mapRef, [items.length]);

  const { strands, knots } = useMemo(() => {
    if (!geo) return { strands: [] as Strand[], knots: [] as Pt[] };
    const origin = geo.pins.origin;
    const stops = items.map((it) => geo.pins[it.id]).filter(Boolean);
    if (!origin || stops.length !== items.length)
      return { strands: [] as Strand[], knots: [] as Pt[] };
    const openIdx = items.findIndex((x) => x.open);
    const lastSolid = openIdx === -1 ? stops.length - 1 : openIdx - 1;
    const solid = routePath(stops.slice(0, lastSolid + 1));
    const spur = routePath([origin, stops[0]]);
    const strands: Strand[] = [
      { id: "spur", d: spur.d, tone: "orange", dashed: true },
      { id: "line", d: solid.d, tone: "orange" },
    ];
    const knots = [...solid.corners];
    if (openIdx !== -1 && lastSolid >= 0) {
      const ext = routePath([stops[lastSolid], stops[openIdx]]);
      strands.push({ id: "ext", d: ext.d, tone: "orange", dashed: true });
      knots.push(...ext.corners);
    }
    return { strands, knots };
  }, [geo, items]);

  return (
    <div className="wk-r">
      <div className="wk-r-board">
        <div className="wk-r-head">
          <span className="wk-r-head-sign">
            <span>WORK LINE</span>
          </span>
          <span className="wk-r-head-sub">
            {items.length} STOPS · OLDEST <span aria-hidden>→</span> NEWEST
          </span>
        </div>

        <div
          className="wk-r-map"
          ref={mapRef}
          style={{ ["--n" as string]: items.length }}
        >
          {geo && (
            <Yarn
              strands={strands}
              knots={knots}
              w={geo.w}
              h={geo.h}
              className="wk-r-yarn"
              lift={4}
            />
          )}

          <a
            className="wk-r-origin"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="wk-r-origin-node" data-pin="origin" aria-hidden />
            <span className="wk-r-origin-sign">EARLIER · LINKEDIN ↗</span>
          </a>

          {items.map((it, i) => {
            const side = i % 2 === 0 ? "top" : "bottom";
            return (
              <div
                key={it.id}
                className={`wk-r-item side-${side}${it.end ? " is-past" : ""}${it.open ? " is-open" : ""}`}
                style={{
                  ["--col" as string]: i + 1,
                  ["--jog" as string]: `${JOGS[i % JOGS.length]}px`,
                }}
              >
                <div className="wk-r-stop">
                  <span
                    className={`wk-r-node${it.open ? " is-open" : ""}`}
                    data-pin={it.id}
                    aria-hidden
                  >
                    <span />
                  </span>
                  <span className="wk-r-sign" aria-hidden>
                    <span>{signText(it)}</span>
                  </span>
                </div>
                <div className="wk-r-cell">
                  {it.open ? <NextStop item={it} /> : <Panel item={it} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <LineAnchor />
    </div>
  );
}

/** A role: a station information panel, pinned by its node. */
function Panel({ item }: { item: WorkItem }) {
  const Tag = item.href ? "a" : "div";
  return (
    <Tag className="wk-r-panel" {...linkProps(item)}>
      <span className="wk-r-panel-head">
        <WorkLogo item={item} className="wk-r-logo" />
        <span className="wk-r-name">{item.name}</span>
      </span>
      <span className="wk-r-photo">
        <WorkShot item={item} />
      </span>
      <span className="wk-r-body">
        <span className="wk-r-role">{item.role}</span>
        {item.line && <span className="wk-r-line">{item.line}</span>}
        <span className="wk-r-foot">
          <span className="wk-r-when">{item.period}</span>
          {item.hrefLabel && (
            <span className="wk-r-link">{item.hrefLabel} ↗</span>
          )}
        </span>
      </span>
    </Tag>
  );
}

/** Freelance: the stop the line is being extended to. */
function NextStop({ item }: { item: WorkItem }) {
  const { copied, copy } = useCopyEmail(WORK_EMAIL);
  return (
    <div className="wk-r-panel wk-r-next">
      <span className="wk-r-hazard" aria-hidden />
      <span className="wk-r-next-k">
        PLANNED EXTENSION
      </span>
      <span className="wk-r-next-head">Your project</span>
      <span className="wk-r-next-line">{item.line}</span>
      <span className="wk-r-next-email">{WORK_EMAIL}</span>
      <span className="wk-r-next-actions">
        <button type="button" className="wk-r-btn" onClick={copy}>
          {copied ? "COPIED ✓" : "COPY EMAIL"}
        </button>
        <a className="wk-r-btn is-ghost" href={`mailto:${WORK_EMAIL}`}>
          EMAIL ME ↗
        </a>
      </span>
    </div>
  );
}
