"use client";

// Red string for the case board (a1), drawn on canvas as twisted twine.
//
// A string is a list of knots: the pins it goes to, in order. Between two
// pins it is pulled tight (a small sag), or slack and free to wander through
// `via` points, which is how it makes a loop. At a pin it goes round the shaft
// before moving on. The path is sampled every pixel and drawn as three-ply
// twine: cast shadow, dark core, slanted plies, light on the upper side,
// stray fibres. Where a slack string crosses itself the later pass is drawn
// again on top with its own shadow, so loops read as loops.
//
// Two bits of life, both one-shot and both off under reduced motion: the
// string runs out from its first pin when the board scrolls into view, and it
// twangs when the piece it holds is hovered.

import { useEffect, useMemo, useRef } from "react";

type XY = [number, number];

export interface Knot {
  at: XY;
  /** Slack: wander through these on the way here. Otherwise pulled tight. */
  via?: XY[];
  /** How far a tight run hangs at its middle, in px. */
  sag?: number;
  /** Turns round the pin: 1 clockwise, -1 the other way, 0 just passes. */
  wrap?: number;
}

export interface TwineSpec {
  id: string;
  knots: Knot[];
  width?: number;
  tone?: "fresh" | "faded";
  /** The last end is cut and fraying. */
  frayed?: boolean;
}

interface Sample {
  x: number;
  y: number;
  /** Unit normal. */
  nx: number;
  ny: number;
  /** How freely this point can swing: 0 at a pin, 1 mid-run. */
  swing: number;
}

const TONES = {
  fresh: {
    core: "#6f0a0c",
    ply: "#c41f1f",
    lit: "#f4786a",
    groove: "#430406",
    fuzz: "#d8423c",
  },
  faded: {
    core: "#5c2f2a",
    ply: "#9c5a52",
    lit: "#cfa094",
    groove: "#3b1b18",
    fuzz: "#b27c72",
  },
};

const WRAP_R = 8;
const PAD = 30;

/** Small seeded random, so the fibres stay put between redraws. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function spline(pts: XY[]): XY[] {
  const out: XY[] = [];
  const P = [pts[0], ...pts, pts[pts.length - 1]];
  for (let i = 1; i < P.length - 2; i++) {
    const [a, b, c, d] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    for (let k = 0; k < 40; k++) {
      const t = k / 40;
      const f = (j: 0 | 1) =>
        0.5 *
        (2 * b[j] +
          (c[j] - a[j]) * t +
          (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t +
          (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      out.push([f(0), f(1)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/** Knots to evenly spaced samples. */
function trace(knots: Knot[]): Sample[] {
  const raw: { p: XY; swing: number }[] = [];
  knots.forEach((k, i) => {
    if (i > 0) {
      const a = knots[i - 1].at;
      const b = k.at;
      let run: XY[];
      if (k.via) run = spline([a, ...k.via, b]);
      else {
        const sag = k.sag ?? 5;
        run = Array.from({ length: 41 }, (_, j) => {
          const t = j / 40;
          return [
            a[0] + (b[0] - a[0]) * t,
            a[1] + (b[1] - a[1]) * t + 4 * sag * t * (1 - t),
          ] as XY;
        });
      }
      run.forEach((p, j) =>
        raw.push({ p, swing: Math.sin((Math.PI * j) / (run.length - 1)) }),
      );
    }
    if (k.wrap) {
      // Come in on one side of the shaft, go round, leave on the other.
      const prev = knots[i - 1]?.at ?? knots[i + 1]?.at ?? k.at;
      const from = Math.atan2(prev[1] - k.at[1], prev[0] - k.at[0]);
      const turns = Math.abs(k.wrap) + 0.4;
      const n = Math.round(turns * 26);
      for (let j = 0; j <= n; j++) {
        const ang = from + Math.sign(k.wrap) * (j / n) * turns * Math.PI * 2;
        const rad = WRAP_R + (j / n) * 1.6;
        raw.push({
          p: [k.at[0] + Math.cos(ang) * rad, k.at[1] + Math.sin(ang) * rad],
          swing: 0,
        });
      }
    }
  });

  // Walk the raw line in 1px steps.
  const out: Sample[] = [];
  let carry = 0;
  for (let i = 1; i < raw.length; i++) {
    const a = raw[i - 1];
    const b = raw[i];
    const len = Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1]);
    let d = carry;
    for (; d < len; d += 1) {
      const t = d / len;
      out.push({
        x: a.p[0] + (b.p[0] - a.p[0]) * t,
        y: a.p[1] + (b.p[1] - a.p[1]) * t,
        nx: 0,
        ny: 0,
        swing: a.swing + (b.swing - a.swing) * t,
      });
    }
    carry = d - len;
  }
  // Round off the corner where a run meets a wrap.
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 2; i < out.length - 2; i++) {
      out[i].x = (out[i - 2].x + out[i - 1].x + out[i].x + out[i + 1].x + out[i + 2].x) / 5;
      out[i].y = (out[i - 2].y + out[i - 1].y + out[i].y + out[i + 1].y + out[i + 2].y) / 5;
    }
  }
  normals(out);
  return out;
}

function normals(s: Sample[]) {
  for (let i = 0; i < s.length; i++) {
    const a = s[Math.max(0, i - 2)];
    const b = s[Math.min(s.length - 1, i + 2)];
    const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    s[i].nx = -(b.y - a.y) / l;
    s[i].ny = (b.x - a.x) / l;
  }
}

/** Where the line crosses itself away from the pins: index of the later pass. */
function crossings(s: Sample[]): number[] {
  const hits: number[] = [];
  const step = 3;
  for (let i = 0; i < s.length; i += step) {
    if (s[i].swing < 0.05) continue;
    for (let j = i + 40; j < s.length; j += step) {
      if (s[j].swing < 0.05) continue;
      if (Math.abs(s[i].x - s[j].x) < 2.5 && Math.abs(s[i].y - s[j].y) < 2.5) {
        if (!hits.some((h) => Math.abs(h - j) < 24)) hits.push(j);
      }
    }
  }
  return hits;
}

function stroke(ctx: CanvasRenderingContext2D, s: Sample[], i0: number, i1: number) {
  ctx.beginPath();
  for (let i = i0; i <= i1; i++) {
    if (i === i0) ctx.moveTo(s[i].x, s[i].y);
    else ctx.lineTo(s[i].x, s[i].y);
  }
  ctx.stroke();
}

/** Shadows come from a copy drawn far off-canvas: works where ctx.filter doesn't. */
function castShadow(
  ctx: CanvasRenderingContext2D,
  s: Sample[],
  i0: number,
  i1: number,
  w: number,
  q: number,
) {
  const far = 6000;
  ctx.save();
  ctx.translate(-far, 0);
  ctx.strokeStyle = "#000";
  for (const [dx, dy, blur, alpha, k] of [
    [4, 8, 5, 0.34, 1],
    [1.4, 2.6, 1.6, 0.5, 0.95],
  ]) {
    ctx.shadowColor = `rgba(26,10,2,${alpha})`;
    ctx.shadowOffsetX = (far + dx) * q;
    ctx.shadowOffsetY = dy * q;
    ctx.shadowBlur = blur * q;
    ctx.lineWidth = w * k;
    stroke(ctx, s, i0, i1);
  }
  ctx.restore();
}

function strand(
  ctx: CanvasRenderingContext2D,
  s: Sample[],
  i0: number,
  i1: number,
  w: number,
  tone: (typeof TONES)["fresh"],
) {
  if (i1 - i0 < 2) return;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = tone.core;
  ctx.lineWidth = w;
  stroke(ctx, s, i0, i1);

  // Plies: short S-curves running edge to edge across the string.
  const pitch = w * 0.92;
  const reach = w * 1.5;
  const half = w * 0.4;
  ctx.lineCap = "butt";
  const first = Math.ceil(i0 / pitch) * pitch;
  for (let d = first; d + reach <= i1; d += pitch) {
    const a = s[Math.round(d)];
    const m = s[Math.round(d + reach / 2)];
    const b = s[Math.round(d + reach)];
    // Light comes from the top left; how much of it this stretch catches.
    const up = m.nx * -0.5 + m.ny * -0.86;
    const side = up >= 0 ? 1 : -1;
    const ply = (colour: string, lw: number, o: number) => {
      ctx.strokeStyle = colour;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(a.x + a.nx * half * o, a.y + a.ny * half * o);
      ctx.quadraticCurveTo(m.x, m.y, b.x - b.nx * half * o, b.y - b.ny * half * o);
      ctx.stroke();
    };
    ply(tone.ply, w * 0.5, 1);
    ply(tone.groove, w * 0.1, 1.15);
    // The glint sits where the ply bulges toward the light.
    const h = s[Math.round(d + reach * (side > 0 ? 0.3 : 0.7))];
    const g = w * 0.17 * side;
    ctx.strokeStyle = tone.lit;
    ctx.globalAlpha = 0.3 + 0.5 * Math.abs(up);
    ctx.lineWidth = w * 0.17;
    ctx.beginPath();
    ctx.moveTo(h.x + h.nx * g * 1.5 - h.ny * -w * 0.22, h.y + h.ny * g * 1.5 + h.nx * -w * 0.22);
    ctx.lineTo(h.x + h.nx * g * 0.7 + h.ny * w * 0.22, h.y + h.ny * g * 0.7 - h.nx * w * 0.22);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Shade the side away from the light so it reads round.
  ctx.globalAlpha = 0.32;
  ctx.strokeStyle = "#1c0202";
  ctx.lineWidth = w * 0.3;
  ctx.beginPath();
  for (let i = i0; i <= i1; i++) {
    const p = s[i];
    const side = p.nx * -0.5 + p.ny * -0.86 >= 0 ? -1 : 1;
    const x = p.x + p.nx * w * 0.36 * side;
    const y = p.y + p.ny * w * 0.36 * side;
    if (i === i0 || Math.hypot(x - s[i - 1].x, y - s[i - 1].y) > w) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Stray fibres.
  ctx.strokeStyle = tone.fuzz;
  ctx.lineWidth = 0.45;
  for (let i = i0 - (i0 % 5) + 5; i < i1; i += 5) {
    const rand = rng(i * 7919);
    if (rand() > 0.62) continue;
    const p = s[i];
    const side = rand() > 0.5 ? 1 : -1;
    const len = 1.2 + rand() * 2.6;
    const lean = (rand() - 0.5) * 5;
    const ex = p.x + p.nx * side * w * 0.45;
    const ey = p.y + p.ny * side * w * 0.45;
    ctx.globalAlpha = 0.35 + rand() * 0.35;
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.quadraticCurveTo(
      ex + p.nx * side * len * 0.7,
      ey + p.ny * side * len * 0.7,
      ex + p.nx * side * len + p.ny * lean * 0.6,
      ey + p.ny * side * len - p.nx * lean * 0.6,
    );
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/** A cut end coming apart into its plies. */
function fray(ctx: CanvasRenderingContext2D, s: Sample[], w: number, tone: (typeof TONES)["fresh"]) {
  const p = s[s.length - 1];
  const tx = p.ny;
  const ty = -p.nx;
  const rand = rng(91);
  for (let i = 0; i < 11; i++) {
    const spread = (i / 10 - 0.5) * 2;
    const len = 9 + rand() * 11;
    ctx.strokeStyle = i % 3 === 0 ? tone.lit : i % 3 === 1 ? tone.ply : tone.core;
    ctx.lineWidth = 0.7 + rand() * 0.7;
    ctx.beginPath();
    ctx.moveTo(p.x + p.nx * spread * w * 0.35, p.y + p.ny * spread * w * 0.35);
    ctx.quadraticCurveTo(
      p.x + tx * len * 0.5 + p.nx * spread * 2,
      p.y + ty * len * 0.5 + p.ny * spread * 2,
      p.x + tx * len + p.nx * spread * (5 + rand() * 4),
      p.y + ty * len + p.ny * spread * (5 + rand() * 4) + 2,
    );
    ctx.stroke();
  }
}

export function Twine({
  spec,
  scale,
  shown,
  pluck,
  dim,
}: {
  spec: TwineSpec;
  /** The board's fit-to-column scale, so the canvas stays sharp. */
  scale: number;
  /** Run the string out once this turns true. */
  shown: boolean;
  /** Changes each time the string should twang. */
  pluck: number;
  dim?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const ran = useRef(false);
  const w = spec.width ?? 5;

  const { line, over, box } = useMemo(() => {
    const line = trace(spec.knots);
    const xs = line.map((p) => p.x);
    const ys = line.map((p) => p.y);
    const x = Math.floor(Math.min(...xs) - PAD);
    const y = Math.floor(Math.min(...ys) - PAD);
    return {
      line,
      over: crossings(line),
      box: {
        x,
        y,
        w: Math.ceil(Math.max(...xs) + PAD) - x,
        h: Math.ceil(Math.max(...ys) + PAD) - y,
      },
    };
  }, [spec]);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const tone = TONES[spec.tone ?? "fresh"];
    const q = Math.min(3, Math.max(1, (window.devicePixelRatio || 1) * scale));
    c.width = Math.round(box.w * q);
    c.height = Math.round(box.h * q);

    const draw = (upTo: number, kick: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, c.width, c.height);
      const end = Math.min(line.length - 1, Math.round(upTo * (line.length - 1)));
      if (end < 3) return;
      ctx.setTransform(q, 0, 0, q, -box.x * q, -box.y * q);
      let s = line;
      if (kick) {
        s = line.map((p) => ({
          ...p,
          x: p.x + p.nx * kick * p.swing,
          y: p.y + p.ny * kick * p.swing,
        }));
      }
      castShadow(ctx, s, 0, end, w, q);
      strand(ctx, s, 0, end, w, tone);
      for (const j of over) {
        if (j > end) continue;
        const a = Math.max(0, j - 15);
        const b = Math.min(end, j + 15);
        ctx.globalCompositeOperation = "source-atop";
        castShadow(ctx, s, a + 4, b - 4, w, q);
        ctx.globalCompositeOperation = "source-over";
        strand(ctx, s, a, b, w, tone);
      }
      if (spec.frayed && end === line.length - 1) fray(ctx, s, w, tone);
    };

    // Running out: only lay down what is new since the last frame, going back
    // a little so the fresh shadow never sits on the string behind it.
    let laid = 0;
    const extend = (upTo: number) => {
      const end = Math.min(line.length - 1, Math.round(upTo * (line.length - 1)));
      if (end - laid < 4) return;
      ctx.setTransform(q, 0, 0, q, -box.x * q, -box.y * q);
      castShadow(ctx, line, laid, end, w, q);
      strand(ctx, line, Math.max(0, laid - 18), end, w, tone);
      laid = end;
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    if (still) {
      draw(1, 0);
      return;
    }
    if (!shown) return;
    const t0 = performance.now();
    if (!ran.current) {
      ran.current = true;
      const ms = Math.min(1700, 500 + line.length * 0.9);
      const run = (t: number) => {
        const u = Math.min(1, Math.max(0, (t - t0) / ms));
        if (u < 1) {
          extend(1 - Math.pow(1 - u, 3));
          raf = requestAnimationFrame(run);
        } else draw(1, 0);
      };
      raf = requestAnimationFrame(run);
    } else if (pluck > 0) {
      const twang = (t: number) => {
        const u = Math.max(0, (t - t0) / 1000);
        const k = 5.5 * Math.exp(-5.5 * u) * Math.sin(u * 62);
        const done = u > 0.8;
        draw(1, done ? 0 : k);
        if (!done) raf = requestAnimationFrame(twang);
      };
      raf = requestAnimationFrame(twang);
    } else {
      draw(1, 0);
    }
    return () => {
      cancelAnimationFrame(raf);
    };
  }, [line, over, box, scale, shown, pluck, spec, w]);

  return (
    <canvas
      ref={ref}
      className={`wk-k-twine${dim ? " is-dim" : ""}`}
      style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
      aria-hidden
    />
  );
}
