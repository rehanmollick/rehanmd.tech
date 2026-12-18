// Things that hang: a damped pendulum you can grab, brush past or jolt.
//
//   const swing = useSwing({ period: 1.5 });
//   <div ref={swing.ref} {...swing.handlers} />   transform-origin at the pivot
//
// Angles are in degrees, CSS direction (positive swings the bottom left). One
// shared animation frame drives every pendulum, and only while something is
// still moving. Under reduced motion nothing swings by itself.

import {
  useEffect,
  useMemo,
  useRef,
  type DragEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

interface Options {
  /** Seconds for one full swing. */
  period: number;
  /** Fraction of speed lost per second. */
  damping?: number;
  max?: number;
  /** How hard scrolling jolts it, like a train pulling off. */
  jolt?: number;
  /** How much a passing pointer drags it along. */
  brush?: number;
  /** One small push the first time it comes into view. */
  nudge?: number;
}

class Pendulum {
  angle = 0;
  speed = 0;
  held: number | null = null;
  seen = false;
  constructor(
    readonly el: HTMLElement,
    readonly o: Required<Options>,
  ) {}
  push(v: number) {
    this.speed += v;
    wake();
  }
  step(dt: number): boolean {
    const { period, damping, max } = this.o;
    if (this.held !== null) {
      // In the hand: follow it closely, and remember how fast it was going.
      const next = this.angle + (this.held - this.angle) * Math.min(1, dt * 22);
      this.speed = (next - this.angle) / dt;
      this.angle = next;
    } else {
      const w = (2 * Math.PI) / period;
      const rad = (this.angle * Math.PI) / 180;
      this.speed -= w * w * ((Math.sin(rad) * 180) / Math.PI) * dt;
      this.speed *= Math.exp(-damping * dt);
      this.angle += this.speed * dt;
    }
    if (Math.abs(this.angle) > max) {
      this.angle = Math.sign(this.angle) * max;
      this.speed *= -0.3;
    }
    const still = this.held === null && Math.abs(this.angle) < 0.03 && Math.abs(this.speed) < 0.4;
    if (still) this.angle = this.speed = 0;
    this.el.style.transform = `rotate(${this.angle.toFixed(3)}deg)`;
    return !still;
  }
}

const all = new Set<Pendulum>();
let raf = 0;
let last = 0;

function wake() {
  if (raf) return;
  last = performance.now();
  raf = requestAnimationFrame(tick);
}
function tick(now: number) {
  const dt = Math.min(0.032, Math.max(0.001, (now - last) / 1000));
  last = now;
  let moving = false;
  for (const p of all) moving = p.step(dt) || moving;
  raf = moving ? requestAnimationFrame(tick) : 0;
}

/** Scroll speed changing is the train braking or pulling away. */
let scrollY = 0;
let scrollV = 0;
function onScroll() {
  const v = window.scrollY - scrollY;
  scrollY = window.scrollY;
  const change = Math.max(-60, Math.min(60, v - scrollV));
  scrollV = v;
  for (const p of all) if (p.seen && p.o.jolt) p.push(change * p.o.jolt);
}

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useSwing(options: Options) {
  const ref = useRef<HTMLDivElement>(null);
  const pend = useRef<Pendulum | null>(null);
  const grab = useRef<{ x: number; y: number; off: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const opts = useRef(options);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const p = new Pendulum(el, { damping: 0.9, max: 70, jolt: 0, nudge: 0, brush: 0.9, ...opts.current });
    pend.current = p;
    all.add(p);
    const quiet = calm();
    if (all.size === 1 && !quiet) {
      scrollY = window.scrollY;
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    let first = true;
    const io = new IntersectionObserver(([e]) => {
      p.seen = e.isIntersecting && !quiet;
      if (p.seen && first) {
        first = false;
        if (p.o.nudge) p.push(p.o.nudge);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      all.delete(p);
      if (all.size === 0) window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handlers = useMemo(() => {
    /** Angle from the pivot to the pointer. */
    const toPointer = (e: ReactPointerEvent) => {
      const el = ref.current as HTMLElement;
      const parent = (el.offsetParent ?? el.parentElement) as HTMLElement;
      const box = parent.getBoundingClientRect();
      const k = parent.offsetWidth ? box.width / parent.offsetWidth : 1;
      const [ox, oy] = getComputedStyle(el).transformOrigin.split(" ").map(parseFloat);
      const px = box.left + (el.offsetLeft + ox) * k;
      const py = box.top + (el.offsetTop + oy) * k;
      return (-Math.atan2(e.clientX - px, Math.max(8, e.clientY - py)) * 180) / Math.PI;
    };
    const end = () => {
      if (!grab.current) return;
      dragged.current = grab.current.moved;
      grab.current = null;
      if (pend.current) pend.current.held = null;
      wake();
    };
    return {
      onPointerDown: (e: ReactPointerEvent) => {
        if (e.button !== 0 || !pend.current) return;
        dragged.current = false;
        grab.current = { x: e.clientX, y: e.clientY, off: toPointer(e) - pend.current.angle, moved: false };
      },
      onPointerMove: (e: ReactPointerEvent) => {
        const p = pend.current;
        const g = grab.current;
        if (!p) return;
        if (g) {
          if (!g.moved && Math.hypot(e.clientX - g.x, e.clientY - g.y) > 5) {
            g.moved = true;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          }
          if (g.moved) {
            p.held = Math.max(-p.o.max, Math.min(p.o.max, toPointer(e) - g.off));
            wake();
          }
        } else if (e.pointerType === "mouse" && e.buttons === 0 && !calm()) {
          // Brushing past.
          p.push(-Math.max(-40, Math.min(40, e.movementX)) * p.o.brush);
        }
      },
      onPointerUp: end,
      onPointerCancel: end,
      // Letting go after a drag is not a click.
      onClickCapture: (e: MouseEvent) => {
        if (!dragged.current) return;
        dragged.current = false;
        e.preventDefault();
        e.stopPropagation();
      },
      onDragStart: (e: DragEvent) => e.preventDefault(),
    };
  }, []);

  return { ref, handlers };
}
