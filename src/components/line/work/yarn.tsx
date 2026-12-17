"use client";

// The string engine behind the three pinboards (a1 case board, a2 route map,
// a3 hung line). Strings are measured, never drawn by hand: each board marks
// its pins with data-pin and its paper with data-card, this file finds them
// after layout and the boards decide which pins to tie together.
//
//   useFitStage   scales a fixed-size desktop board down to the column it sits
//                 in, so a hand-placed layout keeps its composition
//   usePins       pin centres and card rects in board coordinates, re-measured
//                 on resize, font load and image load
//   sagPath       a string hung between two pins (cubic close to a catenary)
//   Yarn          draws strings as yarn: cast shadow, core, two plies

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useState,
  type RefObject,
} from "react";

export interface Pt {
  x: number;
  y: number;
}
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/** How far a string between a and b hangs at its middle. */
export function naturalSag(a: Pt, b: Pt, slack = 0.07, max = 46): number {
  const dx = Math.abs(b.x - a.x);
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  // A steep string barely bows; a level one hangs most.
  return Math.min(max, Math.max(3, len * slack * Math.sqrt(dx / (len || 1))));
}

/** Cubic through a and b whose middle sits `sag` px below the chord. */
export function sagPath(a: Pt, b: Pt, sag: number): string {
  const h = (4 / 3) * sag;
  return `M ${r(a.x)} ${r(a.y)} C ${r(a.x + (b.x - a.x) / 3)} ${r(a.y + (b.y - a.y) / 3 + h)} ${r(
    a.x + (2 * (b.x - a.x)) / 3,
  )} ${r(a.y + (2 * (b.y - a.y)) / 3 + h)} ${r(b.x)} ${r(b.y)}`;
}

/** The point at t (0..1) on sagPath(a, b, sag). */
export function sagPoint(a: Pt, b: Pt, sag: number, t: number): Pt {
  const h = (4 / 3) * sag;
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t + 3 * h * t * (1 - t),
  };
}

/** Several pinned points strung in order, a small hang between each. */
export function chainPath(pts: Pt[], slack = 0.05, max = 18): string {
  if (pts.length < 2) return "";
  let d = "";
  for (let i = 1; i < pts.length; i++) {
    const seg = sagPath(
      pts[i - 1],
      pts[i],
      naturalSag(pts[i - 1], pts[i], slack, max),
    );
    d += i === 1 ? seg : seg.replace(/^M [^C]+/, " ");
  }
  return d;
}

function r(n: number) {
  return Math.round(n * 10) / 10;
}

/**
 * An octilinear route through the points, the way a metro map draws a line:
 * level runs joined by 45 degree diagonals, corners rounded. Returns the path
 * and the corners, where a pin has to hold the yarn.
 */
export function routePath(
  pts: Pt[],
  radius = 12,
): { d: string; corners: Pt[] } {
  if (pts.length < 2) return { d: "", corners: [] };
  // Expand each hop into level / diagonal / level.
  const poly: Pt[] = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const dy = b.y - a.y;
    const dx = b.x - a.x;
    if (Math.abs(dy) < 1 || Math.abs(dx) < 1) {
      poly.push(b);
      continue;
    }
    const run = Math.min(Math.abs(dy), Math.abs(dx));
    const mid = (a.x + b.x) / 2;
    const sx = Math.sign(dx);
    poly.push({ x: mid - (sx * run) / 2, y: a.y });
    poly.push({ x: mid + (sx * run) / 2, y: b.y });
    poly.push(b);
  }
  let d = `M ${r(poly[0].x)} ${r(poly[0].y)}`;
  const corners: Pt[] = [];
  for (let i = 1; i < poly.length - 1; i++) {
    const p = poly[i - 1];
    const c = poly[i];
    const n = poly[i + 1];
    const l1 = Math.hypot(c.x - p.x, c.y - p.y);
    const l2 = Math.hypot(n.x - c.x, n.y - c.y);
    const k = Math.min(radius, l1 / 2, l2 / 2);
    const a1 = {
      x: c.x - ((c.x - p.x) / (l1 || 1)) * k,
      y: c.y - ((c.y - p.y) / (l1 || 1)) * k,
    };
    const a2 = {
      x: c.x + ((n.x - c.x) / (l2 || 1)) * k,
      y: c.y + ((n.y - c.y) / (l2 || 1)) * k,
    };
    d += ` L ${r(a1.x)} ${r(a1.y)} Q ${r(c.x)} ${r(c.y)} ${r(a2.x)} ${r(a2.y)}`;
    // Only real bends need holding; a straight-through point does not.
    const cross = (c.x - p.x) * (n.y - c.y) - (c.y - p.y) * (n.x - c.x);
    if (
      Math.abs(cross) > 1 &&
      !pts.some((q) => Math.hypot(q.x - c.x, q.y - c.y) < 2)
    )
      corners.push(c);
  }
  const last = poly[poly.length - 1];
  d += ` L ${r(last.x)} ${r(last.y)}`;
  return { d, corners };
}

/**
 * The longest stretch of the chord a->b that is not under paper, as the t at
 * its middle. Strings run under the cards, so a tag hung on one has to sit
 * where the string shows.
 */
export function visibleMid(
  a: Pt,
  b: Pt,
  sag: number,
  rects: Rect[],
  pad = 6,
): number | null {
  const N = 60;
  let best: [number, number] | null = null;
  let run: number | null = null;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const p = sagPoint(a, b, sag, t);
    const hidden = rects.some(
      (q) =>
        p.x > q.x - pad &&
        p.x < q.x + q.w + pad &&
        p.y > q.y - pad &&
        p.y < q.y + q.h + pad,
    );
    if (!hidden && run === null) run = i;
    if ((hidden || i === N) && run !== null) {
      const end = hidden ? i - 1 : i;
      if (!best || end - run > best[1] - best[0]) best = [run, end];
      run = null;
    }
  }
  if (!best || best[1] - best[0] < 6) return null;
  return (best[0] + best[1]) / 2 / N;
}

/**
 * Where a tag should hang on the string a->b: just clear of the paper at the
 * b end, so each tag sits under the piece it labels instead of bunching up
 * at a shared hub. Falls back to the longest visible stretch.
 */
export function tagSpot(
  a: Pt,
  b: Pt,
  sag: number,
  rects: Rect[],
  back = 30,
  pad = 8,
): number | null {
  const N = 120;
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const hidden = (t: number) => {
    const p = sagPoint(a, b, sag, t);
    return rects.some(
      (q) =>
        p.x > q.x - pad &&
        p.x < q.x + q.w + pad &&
        p.y > q.y - pad &&
        p.y < q.y + q.h + pad,
    );
  };
  for (let i = N; i >= 0; i--) {
    const t = i / N;
    if (!hidden(t)) {
      const tt = t - back / len;
      if (tt > 0.08 && !hidden(tt)) return tt;
      break;
    }
  }
  return visibleMid(a, b, sag, rects, pad);
}

/**
 * Fit a fixed-size board into its column. At or above `minWidth` the stage
 * keeps its design size and is scaled down with a transform; below it the
 * stage is left to CSS (the phone layout).
 */
export function useFitStage(
  outer: RefObject<HTMLElement | null>,
  stage: RefObject<HTMLElement | null>,
  design: { w: number; h: number },
  minWidth = 900,
) {
  const [scale, setScale] = useState<number | null>(null);
  useIsoLayoutEffect(() => {
    const o = outer.current;
    const s = stage.current;
    if (!o || !s) return;
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    const fit = () => {
      if (!mq.matches) {
        s.style.transform = "";
        s.style.left = "";
        o.style.height = "";
        setScale(null);
        return;
      }
      const k = Math.min(1, o.clientWidth / design.w);
      s.style.transform = `scale(${k})`;
      s.style.left = `${Math.max(0, (o.clientWidth - design.w * k) / 2)}px`;
      o.style.height = `${design.h * k}px`;
      setScale(k);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    mq.addEventListener("change", fit);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", fit);
    };
  }, [design.w, design.h, minWidth]);
  return scale;
}

export interface PinGeo {
  pins: Record<string, Pt>;
  cards: Record<string, Rect>;
  w: number;
  h: number;
}

/** Pin centres ([data-pin]) and card boxes ([data-card]) in stage coordinates. */
export function usePins(
  stage: RefObject<HTMLElement | null>,
  deps: unknown[] = [],
): PinGeo | null {
  const [geo, setGeo] = useState<PinGeo | null>(null);

  const measure = useCallback(() => {
    const s = stage.current;
    if (!s) return;
    const sr = s.getBoundingClientRect();
    const k = s.offsetWidth ? sr.width / s.offsetWidth : 1;
    const pins: Record<string, Pt> = {};
    const cards: Record<string, Rect> = {};
    s.querySelectorAll<HTMLElement>("[data-pin]").forEach((el) => {
      const b = el.getBoundingClientRect();
      pins[el.dataset.pin as string] = {
        x: (b.left + b.width / 2 - sr.left) / k + s.scrollLeft,
        y: (b.top + b.height / 2 - sr.top) / k,
      };
    });
    s.querySelectorAll<HTMLElement>("[data-card]").forEach((el) => {
      const b = el.getBoundingClientRect();
      cards[el.dataset.card as string] = {
        x: (b.left - sr.left) / k + s.scrollLeft,
        y: (b.top - sr.top) / k,
        w: b.width / k,
        h: b.height / k,
      };
    });
    setGeo({
      pins,
      cards,
      w: Math.max(s.scrollWidth, s.offsetWidth),
      h: s.offsetHeight,
    });
  }, [stage]);

  useEffect(() => {
    const s = stage.current;
    if (!s) return;
    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(s);
    const onLoad = () => measure();
    s.addEventListener("load", onLoad, true);
    window.addEventListener("resize", onLoad);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => {
      ro.disconnect();
      s.removeEventListener("load", onLoad, true);
      window.removeEventListener("resize", onLoad);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure, ...deps]);

  return geo;
}

export interface Strand {
  id: string;
  d: string;
  /** red: fresh yarn; old: a past role's, darker; orange: the Orange Line's. */
  tone?: "red" | "old" | "orange";
  dashed?: boolean;
  state?: "lit" | "dim";
}

/** Yarn: a soft cast shadow on the cork, the core, and two plies of twist. */
export function Yarn({
  strands,
  w,
  h,
  className,
  lift = 5,
  knots = [],
}: {
  strands: Strand[];
  /** Small brass pins holding the yarn at its bends. */
  knots?: Pt[];
  w: number;
  h: number;
  className?: string;
  /** How far off the board the string sits: sets the shadow offset. */
  lift?: number;
}) {
  const fid = `yarn${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      className={`yarn${className ? ` ${className}` : ""}`}
      width={w}
      height={h}
      viewBox={`0 0 ${w || 1} ${h || 1}`}
      style={{ width: w, height: h }}
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <filter id={fid} x="-10%" y="-10%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="1.8" />
        </filter>
      </defs>
      {strands.map((s) => (
        <g
          key={s.id}
          className={`yarn-strand tone-${s.tone ?? "red"}${s.dashed ? " is-dashed" : ""}${s.state ? ` is-${s.state}` : ""}`}
        >
          <path
            d={s.d}
            className="yarn-shadow"
            filter={`url(#${fid})`}
            transform={`translate(${lift * 0.4} ${lift})`}
          />
          <path d={s.d} className="yarn-core" />
          <path d={s.d} className="yarn-ply" />
          <path d={s.d} className="yarn-ply2" />
        </g>
      ))}
      {knots.map((k, i) => (
        <g key={`k${i}`} className="yarn-knot">
          <circle
            cx={k.x + 1.5}
            cy={k.y + 3}
            r={4.2}
            className="yarn-knot-shadow"
            filter={`url(#${fid})`}
          />
          <circle cx={k.x} cy={k.y} r={4.2} className="yarn-knot-head" />
          <circle
            cx={k.x - 1.3}
            cy={k.y - 1.3}
            r={1.3}
            className="yarn-knot-shine"
          />
        </g>
      ))}
    </svg>
  );
}
