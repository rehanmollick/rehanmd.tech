"use client";

// Variant A: the interchange. The Orange Line ends at a hub and four
// coloured lines branch out of it to four station signs, drawn the way a
// transit map bundles lines: they leave the hub side by side, run parallel,
// then turn off to their own platform. Freelance is the dashed one, a
// planned extension still taking routes.
//
// Line geometry is measured from the DOM (like MetroTrack), so it follows
// the signs at every width. Desktop: hub in the middle column, signs left
// and right. Below 1024px: hub on the left rail, signs stacked beside it.

import { useEffect, useRef, useState } from "react";
import type { WorkItem } from "@/lib/workShared";
import { WORK_EMAIL } from "@/lib/workShared";
import { LineAnchor, WorkLogo, useCopyEmail } from "./WorkShared";

// Grid placement for items 0..3: top-left, top-right, bottom-left, bottom-right.
const AREAS = ["a", "b", "c", "d"];

interface Route {
  id: string;
  d: string;
  color: string;
  dashed: boolean;
}

export default function WorkInterchange({ items }: { items: WorkItem[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const draw = () => {
      const root = rootRef.current;
      if (!root) return;
      const rr = root.getBoundingClientRect();
      setBox({ w: rr.width, h: rr.height });
      const hub = root.querySelector<HTMLElement>(".wk-a-hub-ring");
      if (!hub) return;
      const hr = hub.getBoundingClientRect();
      const cx = hr.left - rr.left + hr.width / 2;
      const cy = hr.top - rr.top + hr.height / 2;
      const stacked = window.matchMedia("(max-width: 1024px)").matches;

      const next: Route[] = [];
      root.querySelectorAll<HTMLElement>(".wk-a-sign").forEach((sign, i) => {
        const item = items[i];
        if (!item) return;
        const sr = sign.getBoundingClientRect();
        const sy = sr.top - rr.top + Math.min(46, sr.height / 2);
        let d: string;
        if (stacked) {
          // Down the rail side by side, then out to the sign.
          const x = cx + (i - 1.5) * 7;
          const sx = sr.left - rr.left;
          d = `M ${x} ${cy} L ${x} ${sy - 10} Q ${x} ${sy} ${x + 10} ${sy} L ${sx} ${sy}`;
        } else {
          const left = sr.left - rr.left < cx;
          const sx = left ? sr.right - rr.left : sr.left - rr.left;
          const dir = left ? -1 : 1;
          // Lines bound for the same side leave the hub a few px apart and
          // turn at staggered points, so they run parallel like a map.
          const top = sy < cy;
          const y0 = cy + (top ? -6 : 6);
          const turnX = cx + dir * (hr.width / 2 + (top ? 26 : 44));
          const r = 14;
          const vy = sy < y0 ? -1 : 1;
          d =
            `M ${cx} ${y0} L ${turnX - dir * r} ${y0} ` +
            `Q ${turnX} ${y0} ${turnX} ${y0 + vy * r} ` +
            `L ${turnX} ${sy - vy * r} Q ${turnX} ${sy} ${turnX + dir * r} ${sy} ` +
            `L ${sx} ${sy}`;
        }
        next.push({ id: item.id, d, color: item.color, dashed: Boolean(item.open) });
      });
      setRoutes(next);
    };

    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    schedule();
    const ro = new ResizeObserver(schedule);
    if (rootRef.current) ro.observe(rootRef.current);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <div className="wk-a" ref={rootRef}>
      <svg
        className="wk-a-lines"
        aria-hidden
        viewBox={box.w ? `0 0 ${box.w} ${box.h}` : undefined}
        width={box.w || undefined}
        height={box.h || undefined}
      >
        {routes.map((r) => (
          <g key={r.id}>
            <path d={r.d} stroke="#000" strokeOpacity="0.55" strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d={r.d}
              stroke={r.color}
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={r.dashed ? "2 12" : undefined}
            />
          </g>
        ))}
      </svg>

      <div className="wk-a-grid">
        <div className="wk-a-hub">
          <span className="wk-a-hub-ring">
            <LineAnchor className="wk-a-anchor" />
          </span>
          <span className="wk-a-hub-label">INTERCHANGE</span>
        </div>
        {items.map((it, i) => (
          <div key={it.id} className={`wk-a-cell area-${AREAS[i]}`}>
            {it.open ? <OpenSign item={it} /> : <Sign item={it} />}
          </div>
        ))}
      </div>
    </div>
  );
}

function Sign({ item }: { item: WorkItem }) {
  return (
    <a
      className="wk-a-sign"
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ ["--line" as string]: item.color }}
    >
      <span className="wk-a-roundel">
        <WorkLogo item={item} />
      </span>
      <span className="wk-a-text">
        <span className="wk-a-name">{item.name}</span>
        <span className="wk-a-role">{item.role}</span>
        <span className="wk-a-line">{item.line}</span>
        <span className="wk-a-link">{item.hrefLabel} ↗</span>
      </span>
    </a>
  );
}

function OpenSign({ item }: { item: WorkItem }) {
  const { copied, copy } = useCopyEmail(WORK_EMAIL);
  return (
    <div className="wk-a-sign is-open" style={{ ["--line" as string]: item.color }}>
      <span className="wk-a-roundel">
        <WorkLogo item={item} />
      </span>
      <span className="wk-a-text">
        <span className="wk-a-name">{item.name}</span>
        <span className="wk-a-role">{item.role} · new routes</span>
        <span className="wk-a-line">{item.line}</span>
        <span className="wk-a-cta">
          <button type="button" onClick={copy}>
            {copied ? "COPIED ✓" : "COPY EMAIL"}
          </button>
          <a href={item.href}>{WORK_EMAIL}</a>
        </span>
      </span>
    </div>
  );
}
