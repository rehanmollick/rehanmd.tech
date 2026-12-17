"use client";

// a3 · Hung line. A glass-fronted station notice case. Inside, red string is
// strung across the cork and each role's front page hangs from it on a brass
// bulldog clip, printed big: this is the variant that gives the sites the
// most room. The string kinks where each print pulls it down. Dates are
// ticket stubs stuck to the prints. Past roles hang on a shorter, lower
// string. Freelance is the OPEN sign, hung on its own nail.
//
// Desktop is a hand-placed 1120x900 case, scaled to fit the column. Phones:
// each string is a strip you swipe, the string running through the clips.

import { useMemo, useRef, type CSSProperties } from "react";
import type { WorkData, WorkItem } from "@/lib/workShared";
import { LINKEDIN_URL, WORK_EMAIL } from "@/lib/workShared";
import {
  LineAnchor,
  WorkLogo,
  WorkShot,
  linkProps,
  useCopyEmail,
} from "./WorkShared";
import {
  Yarn,
  chainPath,
  sagPath,
  useFitStage,
  usePins,
  type Strand,
} from "./yarn";

const DESIGN = { w: 1120, h: 900 };

/** Where a print hangs: a point on a swag of string between two pins. */
function swag(
  x0: number,
  x1: number,
  y: number,
  sag: number,
  n: number,
  gap: number,
) {
  const span = x1 - x0;
  const used = gap * (n - 1);
  const start = x0 + (span - used) / 2;
  return Array.from({ length: n }, (_, i) => {
    const x = start + i * gap;
    const t = (x - x0) / span;
    return { x, y: y + 4 * sag * t * (1 - t) };
  });
}

const TOP = { x0: 36, x1: 1084, y: 50, sag: 96, gap: 332 };
const LOW = { x0: 36, x1: 716, y: 542, sag: 46, gap: 238 };
const NAIL = { x: 902, y: 540 };

export default function WorkHung({ work }: { work: WorkData }) {
  const now = work.current.filter((x) => !x.open);
  const open = work.current.find((x) => x.open);
  const past = work.past;
  const fits = now.length <= 3 && past.length <= 2;

  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const lowRef = useRef<HTMLDivElement>(null);
  const scale = useFitStage(outerRef, stageRef, DESIGN, fits ? 900 : 99999);
  const desk = scale !== null;
  const topGeo = usePins(topRef, [scale]);
  const lowGeo = usePins(lowRef, [scale]);

  const topSpots = swag(TOP.x0, TOP.x1, TOP.y, TOP.sag, now.length, TOP.gap);
  // Past prints and the LinkedIn tag share the lower string.
  const lowSpots = swag(
    LOW.x0,
    LOW.x1,
    LOW.y,
    LOW.sag,
    past.length + 1,
    LOW.gap,
  );

  const topStrands = useMemo<Strand[]>(() => {
    if (!topGeo) return [];
    const p = topGeo.pins;
    const ids = [
      "top-l",
      ...now.map((x) => x.id),
      ...(!desk && open ? ["open"] : []),
      "top-r",
    ];
    const pts = ids.map((id) => p[id]).filter(Boolean);
    const out: Strand[] = [
      { id: "top", d: chainPath(pts, desk ? 0.03 : 0.04, desk ? 12 : 10) },
    ];
    if (open && p.open && p["open-l"] && p["open-r"]) {
      out.push({ id: "open-l", d: sagPath(p.open, p["open-l"], 1) });
      out.push({ id: "open-r", d: sagPath(p.open, p["open-r"], 1) });
    }
    return out;
  }, [topGeo, now, open, desk]);

  const lowStrands = useMemo<Strand[]>(() => {
    if (!lowGeo) return [];
    const p = lowGeo.pins;
    const ids = ["low-l", ...past.map((x) => x.id), "note", "low-r"];
    const pts = ids.map((id) => p[id]).filter(Boolean);
    return [
      {
        id: "low",
        d: chainPath(pts, desk ? 0.03 : 0.04, desk ? 10 : 10),
        tone: "old",
      },
    ];
  }, [lowGeo, past, desk]);

  const at = (s: { x: number; y: number } | undefined) =>
    s
      ? { ["--x" as string]: `${s.x}px`, ["--y" as string]: `${s.y}px` }
      : undefined;

  return (
    <div className="wk-h">
      <div className="wk-h-case">
        <div className="wk-h-header">
          <span className="wk-h-header-title">NOTICES</span>
          <span className="wk-h-header-sub">WORK · NOW AND BEFORE</span>
        </div>
        <div className={`wk-h-cork${fits ? "" : " is-flow"}`} ref={outerRef}>
          <div className="wk-h-stage" ref={stageRef}>
            {/* Now: the long string across the top. */}
            <span className="wk-h-label" aria-hidden>
              NOW · SWIPE →
            </span>
            <div className="wk-h-strip is-top" ref={topRef}>
              {topGeo && (
                <Yarn
                  strands={topStrands}
                  w={topGeo.w}
                  h={topGeo.h}
                  className="wk-h-yarn"
                  lift={7}
                />
              )}
              <span
                className="wk-h-anchor"
                data-pin="top-l"
                style={at(desk ? { x: TOP.x0, y: TOP.y } : undefined)}
                aria-hidden
              />
              {now.map((it, i) => (
                <Print
                  key={it.id}
                  item={it}
                  style={at(fits ? topSpots[i] : undefined)}
                />
              ))}
              {open && (
                <OpenSign item={open} style={at(fits ? NAIL : undefined)} />
              )}
              <span
                className="wk-h-anchor is-end"
                data-pin="top-r"
                style={at(desk ? { x: TOP.x1, y: TOP.y } : undefined)}
                aria-hidden
              />
            </div>

            {/* Before: a shorter string, lower down. */}
            <span className="wk-h-label" aria-hidden>
              BEFORE
            </span>
            <div className="wk-h-strip is-low" ref={lowRef}>
              {lowGeo && (
                <Yarn
                  strands={lowStrands}
                  w={lowGeo.w}
                  h={lowGeo.h}
                  className="wk-h-yarn"
                  lift={6}
                />
              )}
              <span
                className="wk-h-anchor"
                data-pin="low-l"
                style={at(desk ? { x: LOW.x0, y: LOW.y } : undefined)}
                aria-hidden
              />
              {past.map((it, i) => (
                <Print
                  key={it.id}
                  item={it}
                  past
                  style={at(fits ? lowSpots[i] : undefined)}
                />
              ))}
              <a
                className="wk-h-hang wk-h-luggage"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={at(fits ? lowSpots[past.length] : undefined)}
              >
                <span className="wk-h-clip" data-pin="note" aria-hidden />
                <span className="wk-h-luggage-tag">
                  <span className="wk-h-luggage-hole" aria-hidden />
                  <span className="wk-h-luggage-k">THE REST</span>
                  <span className="wk-h-luggage-v">on LinkedIn ↗</span>
                </span>
              </a>
              <span
                className="wk-h-anchor is-end"
                data-pin="low-r"
                style={at(desk ? { x: LOW.x1, y: LOW.y } : undefined)}
                aria-hidden
              />
            </div>
          </div>
        </div>
        <span className="wk-h-glass" aria-hidden />
        <span className="wk-h-lock" aria-hidden />
      </div>
      <LineAnchor />
    </div>
  );
}

function Print({
  item,
  past,
  style,
}: {
  item: WorkItem;
  past?: boolean;
  style?: CSSProperties;
}) {
  const Tag = item.href ? "a" : "div";
  return (
    <Tag
      className={`wk-h-hang wk-h-print${past ? " is-past" : ""}`}
      style={style}
      {...linkProps(item)}
    >
      <span className="wk-h-clip" data-pin={item.id} aria-hidden />
      <span className="wk-h-paper">
        <span className="wk-h-photo">
          <WorkShot item={item} />
        </span>
        <span className={`wk-h-ticket${past ? " is-past" : ""}`} aria-hidden>
          <span className="wk-h-ticket-k">{item.end ? "TRIP" : "SINCE"}</span>
          <span className="wk-h-ticket-v">
            {item.end ? item.period : item.since}
          </span>
        </span>
        <span className="wk-h-cap">
          <WorkLogo item={item} className="wk-h-logo" />
          <span className="wk-h-who">
            <span className="wk-h-name">{item.name}</span>
            <span className="wk-h-role">{item.role}</span>
          </span>
        </span>
        {item.line && <span className="wk-h-line">{item.line}</span>}
        {item.hrefLabel && (
          <span className="wk-h-link">{item.hrefLabel} ↗</span>
        )}
      </span>
    </Tag>
  );
}

function OpenSign({ item, style }: { item: WorkItem; style?: CSSProperties }) {
  const { copied, copy } = useCopyEmail(WORK_EMAIL);
  return (
    <div className="wk-h-hang wk-h-sign" style={style}>
      <span className="wk-h-nail" data-pin="open" aria-hidden />
      <div className="wk-h-board">
        <span className="wk-h-hole l" data-pin="open-l" aria-hidden />
        <span className="wk-h-hole r" data-pin="open-r" aria-hidden />
        <span className="wk-h-sign-big">OPEN</span>
        <span className="wk-h-sign-sub">
          {item.role.replace(/^Open /i, "")}
        </span>
        <span className="wk-h-sign-line">{item.line}</span>
        <span className="wk-h-sign-email">{WORK_EMAIL}</span>
        <span className="wk-h-sign-actions">
          <button type="button" className="wk-h-btn" onClick={copy}>
            {copied ? "COPIED ✓" : "COPY EMAIL"}
          </button>
          <a className="wk-h-btn is-ghost" href={`mailto:${WORK_EMAIL}`}>
            EMAIL ME ↗
          </a>
        </span>
      </div>
    </div>
  );
}
