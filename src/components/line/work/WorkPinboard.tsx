"use client";

// Pinboard: the station's staff noticeboard. Each role is a polaroid of its
// front page, pushpinned along a red rope strung across the cork: one rope
// for now, one for before. The freelance note is the last thing on the now
// rope, an index card with the email on it.
//
// The rope is measured, not drawn by hand: every pin inside a row is found
// after layout and the rope runs edge to pin to pin to edge, sagging a
// little between each. Rows that wrap (tablet) get one rope per line; on
// phones a row is a swipe strip and its rope scrolls with it.

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { WorkData, WorkItem } from "@/lib/workShared";
import { LINKEDIN_URL, WORK_EMAIL } from "@/lib/workShared";
import { LineAnchor, WorkLogo, WorkShot, linkProps, useCopyEmail } from "./WorkShared";

const TILTS = [-1.6, 1.1, -0.6, 1.4, -1.2, 0.7];
const PIN_COLORS = ["#c62f25", "#2f6fb0", "#e0a526", "#3d8a4f", "#c62f25", "#7b4bb3"];

export default function WorkPinboard({ work }: { work: WorkData }) {
  const { current, past } = work;
  return (
    <div className="wk-p">
      <div className="wk-p-board">
        <div className="wk-p-plate">STAFF NOTICES</div>

        <RopeRow label="NOW" className="is-now">
          {current.map((it, i) =>
            it.open ? <OpenNote key={it.id} item={it} tilt={TILTS[i % TILTS.length]} /> : <Polaroid key={it.id} item={it} i={i} />,
          )}
        </RopeRow>

        {past.length > 0 && (
          <RopeRow label="BEFORE" className="is-past">
            {past.map((it, i) => (
              <Polaroid key={it.id} item={it} i={i + 2} past />
            ))}
            <a className="wk-p-card wk-p-sticky" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              <Pin color="#2f6fb0" />
              <span>The full list lives on LinkedIn</span>
              <span className="wk-p-sticky-link">linkedin ↗</span>
            </a>
          </RopeRow>
        )}
      </div>
      <LineAnchor />
    </div>
  );
}

interface Rope {
  d: string;
}

/** One rope's worth of cards. Draws the rope through every .wk-p-pin inside. */
function RopeRow({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [ropes, setRopes] = useState<Rope[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const measure = () => {
      const r = row.getBoundingClientRect();
      const w = row.scrollWidth;
      const h = row.offsetHeight;
      const pins = Array.from(row.querySelectorAll<HTMLElement>(".wk-p-pin")).map((p) => {
        const b = p.getBoundingClientRect();
        return { x: b.left + b.width / 2 - r.left + row.scrollLeft, y: b.top + b.height / 2 - r.top };
      });
      // Group pins into visual lines (a wrapped row has several).
      const lines: { x: number; y: number }[][] = [];
      for (const p of pins.sort((a, b) => a.y - b.y || a.x - b.x)) {
        const line = lines.find((l) => Math.abs(l[0].y - p.y) < 40);
        if (line) line.push(p);
        else lines.push([p]);
      }
      const next = lines.map((line) => {
        const pts = line.sort((a, b) => a.x - b.x);
        const y0 = pts[0].y;
        // Tied off at both edges of the row, a touch higher than the pins.
        const all = [{ x: 0, y: y0 - 6 }, ...pts, { x: w, y: pts[pts.length - 1].y - 6 }];
        let d = `M ${all[0].x} ${all[0].y}`;
        for (let k = 1; k < all.length; k++) {
          const a = all[k - 1];
          const b = all[k];
          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          const sag = Math.min(14, dist * 0.06);
          d += ` Q ${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + sag} ${b.x} ${b.y}`;
        }
        return { d };
      });
      setBox({ w, h });
      setRopes(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    row.querySelectorAll("img").forEach((img) => img.addEventListener("load", measure, { once: true }));
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={`wk-p-section ${className ?? ""}`}>
      <span className="wk-p-label">{label}</span>
      <div className="wk-p-row" ref={rowRef}>
        <svg
          className="wk-p-rope"
          width={box.w}
          height={box.h}
          style={{ width: box.w, height: box.h }}
          viewBox={`0 0 ${box.w || 1} ${box.h || 1}`}
          preserveAspectRatio="none"
          aria-hidden
        >
          {ropes.map((r, i) => (
            <g key={i}>
              <path d={r.d} className="wk-p-rope-shadow" />
              <path d={r.d} className="wk-p-rope-base" />
              <path d={r.d} className="wk-p-rope-twist" />
            </g>
          ))}
        </svg>
        {children}
      </div>
    </div>
  );
}

function Pin({ color }: { color: string }) {
  return <span className="wk-p-pin" style={{ ["--pin" as string]: color }} aria-hidden />;
}

function Polaroid({ item, i, past }: { item: WorkItem; i: number; past?: boolean }) {
  const Tag = item.href ? "a" : "div";
  return (
    <Tag
      className={`wk-p-card wk-p-polaroid${past ? " is-past" : ""}`}
      style={{ ["--tilt" as string]: `${TILTS[i % TILTS.length]}deg` }}
      {...linkProps(item)}
    >
      <Pin color={PIN_COLORS[i % PIN_COLORS.length]} />
      <span className="wk-p-photo">
        <WorkShot item={item} />
      </span>
      <span className="wk-p-caption">
        <WorkLogo item={item} className="wk-p-logo" />
        <span className="wk-p-who">
          <span className="wk-p-name">{item.name}</span>
          <span className="wk-p-role">{item.role}</span>
        </span>
      </span>
      {item.line && <span className="wk-p-line">{item.line}</span>}
      <span className="wk-p-foot">
        <span className="wk-p-date">{item.period}</span>
        {item.hrefLabel && <span className="wk-p-link">{item.hrefLabel} ↗</span>}
      </span>
    </Tag>
  );
}

function OpenNote({ item, tilt }: { item: WorkItem; tilt: number }) {
  const { copied, copy } = useCopyEmail(WORK_EMAIL);
  return (
    <div className="wk-p-card wk-p-note" style={{ ["--tilt" as string]: `${tilt}deg` }}>
      <Pin color="#c62f25" />
      <span className="wk-p-note-kicker">{item.role}</span>
      <span className="wk-p-note-head">Got something to build?</span>
      <span className="wk-p-note-body">{item.line}</span>
      <span className="wk-p-note-email">{WORK_EMAIL}</span>
      <span className="wk-p-note-actions">
        <button type="button" className="wk-p-note-btn" onClick={copy}>
          {copied ? "COPIED ✓" : "COPY EMAIL"}
        </button>
        <a className="wk-p-note-btn is-ghost" href={`mailto:${WORK_EMAIL}`}>
          EMAIL ME ↗
        </a>
      </span>
    </div>
  );
}
