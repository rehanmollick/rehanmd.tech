"use client";

// a1 · Case board. One length of red string, and what it does to each group
// is the message:
//   now      BetterCampus and IEX Devs overlap in the biggest spot, and the
//            string is lassoed twice round the pair of them
//   side     Trevlyn hangs off to the right on slack string with a loop in it
//   past     older, smaller, yellowed prints on faded string that zigzags
//            back through them to the LinkedIn slip and ends cut and fraying
//   freelance  the gig's card, then the string runs on to a tear-off flyer
//            and into a spool with plenty left on it
// My GitHub card sits where the strings meet. Cork, pins, wood and spool are
// Blender renders in public/work/board/; the string is drawn by twine.tsx.
//
// Everything is hand-placed on one of two boards, 1120 wide or 360 for
// phones, and scaled to the column. Positions are fixed, so pins and string
// always agree.

import { Covered_By_Your_Grace } from "next/font/google";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { WorkData, WorkItem } from "@/lib/workShared";
import { GITHUB_URL, LINKEDIN_URL, WORK_EMAIL } from "@/lib/workShared";
import WorkRoute from "./WorkRoute";
import { LineAnchor, WorkLogo, WorkShot, linkProps } from "./WorkShared";
import { Twine, type Knot, type TwineSpec } from "./twine";

// Marker pen on masking tape.
const marker = Covered_By_Your_Grace({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker",
  display: "swap",
});

type XY = [number, number];
type Group = "now" | "side" | "past" | "gig";

/** x, y, width, tilt, and where the pin goes through (board coordinates). */
interface Spot {
  x: number;
  y: number;
  w: number;
  r: number;
  pin: XY;
}
interface Board {
  w: number;
  h: number;
  github: Spot;
  now: Spot[];
  side: Spot;
  past: Spot[];
  gig: Spot;
  flyer: Spot;
  more: Spot;
  spool: { x: number; y: number; size: number };
  /** Pins with no paper under them: they only hold string. */
  bare: XY[];
  tape: { text: string; x: number; y: number; r: number }[];
  strings: (TwineSpec & { group: Group })[];
}

/** Twice round the outside of a set of pins, the second lap a hair off. */
function lasso(from: XY, pins: XY[], via?: XY[]): Knot[] {
  const lap = (o: number) =>
    pins.map<Knot>(([x, y], i) => ({
      at: [x + o * (i % 2 ? 1 : -1), y + o * (i % 3 ? -1 : 1)],
      sag: 2 + o,
      wrap: 1,
    }));
  return [{ at: from, wrap: 1 }, ...lap(0).map((k, i) => (i === 0 && via ? { ...k, via } : k)), ...lap(3.5), { at: pins[0], sag: 3, wrap: 1 }];
}

function wide(past: number): Board {
  const ring: XY[] = [
    [342, 482],
    [36, 436],
    [42, 66],
    [346, 40],
    [652, 84],
    [664, 446],
  ];
  const three = past > 2;
  // Two past roles make a Z with the LinkedIn slip as its last corner, so every
  // pin on the string is holding something. Three hang in a row.
  const pastSpots: Spot[] = three
    ? [
        { x: 336, y: 640, w: 146, r: 1.4, pin: [408, 651] },
        { x: 184, y: 630, w: 146, r: -1.2, pin: [256, 641] },
        { x: 32, y: 642, w: 146, r: 1, pin: [104, 653] },
      ]
    : [
        { x: 262, y: 556, w: 182, r: -1.5, pin: [278, 568] },
        { x: 34, y: 640, w: 186, r: 1.6, pin: [205, 652] },
      ];
  const more: Spot = three
    ? { x: 54, y: 926, w: 220, r: -1.2, pin: [70, 940] }
    : { x: 240, y: 884, w: 220, r: 1.4, pin: [256, 898] };
  return {
    w: 1120,
    h: 985,
    github: { x: 448, y: 508, w: 272, r: -1.2, pin: [468, 520] },
    now: [
      { x: 66, y: 88, w: 288, r: -2.8, pin: [210, 101] },
      { x: 338, y: 110, w: 286, r: 2.2, pin: [482, 123] },
    ],
    side: { x: 848, y: 100, w: 226, r: 2.6, pin: [870, 113] },
    past: pastSpots,
    gig: { x: 494, y: 692, w: 274, r: -1.4, pin: [734, 705] },
    flyer: { x: 846, y: 486, w: 230, r: 1.2, pin: [864, 499] },
    more,
    spool: { x: 992, y: 908, size: 222 },
    bare: ring,
    tape: [
      { text: "now", x: 30, y: 24, r: -5 },
      { text: "on the side", x: 902, y: 396, r: -2.5 },
      three ? { text: "before", x: 92, y: 540, r: -3 } : { text: "before", x: 66, y: 566, r: -4 },
      { text: "freelance", x: 512, y: 660, r: 2 },
    ],
    strings: [
      { id: "now", group: "now", width: 5.4, knots: lasso([468, 520], ring) },
      {
        id: "side",
        group: "side",
        width: 4.8,
        knots: [
          { at: [702, 515], wrap: 1 },
          {
            at: [870, 113],
            via: [
              [750, 484],
              [792, 420],
              [790, 344],
              [740, 318],
              [704, 356],
              [728, 408],
              [786, 398],
              [826, 316],
              [832, 206],
            ],
            wrap: 2,
          },
        ],
      },
      {
        id: "past",
        group: "past",
        width: 4.4,
        tone: "faded",
        frayed: true,
        knots: [
          { at: [468, 520], wrap: -1 },
          ...pastSpots.map<Knot>((p) => ({ at: p.pin, sag: three ? 9 : 5, wrap: -1 })),
          // Round the last pin, then the end hangs loose.
          ...(three ? [] : [{ at: more.pin, sag: 2, wrap: -1 }]),
          three
            ? { at: [34, 716], via: [[46, 668]] }
            : { at: [216, 944], via: [[230, 908]] },
        ],
      },
      {
        id: "gig",
        group: "gig",
        width: 5,
        knots: [
          { at: [702, 515], wrap: -1 },
          { at: [734, 705], sag: 3, wrap: 2 },
          { at: [864, 499], sag: 9, wrap: 1 },
          { at: [1058, 503], sag: 7, wrap: 1 },
          {
            at: [1034, 884],
            via: [
              [1096, 580],
              [1086, 690],
              [1100, 790],
              [1078, 858],
            ],
          },
        ],
      },
    ],
  };
}

function narrow(past: number): Board {
  const ring: XY[] = [
    [348, 204],
    [346, 782],
    [180, 800],
    [14, 776],
    [12, 200],
    [180, 176],
  ];
  const three = past > 2;
  const pastSpots: Spot[] = [
    { x: 178, y: 1190, w: 158, r: -1.6, pin: [320, 1201] },
    { x: 14, y: 1206, w: 158, r: 2, pin: [158, 1217] },
  ];
  // A third past role hangs on its own row; everything below moves down.
  const d = three ? 290 : 0;
  if (three) pastSpots.push({ x: 158, y: 1490, w: 158, r: -1.6, pin: [172, 1502] });
  const more: Spot = three
    ? { x: 134, y: 1778, w: 190, r: -1.4, pin: [150, 1792] }
    : { x: 156, y: 1488, w: 190, r: -1.4, pin: [172, 1502] };
  return {
    w: 360,
    h: 2272 + d,
    github: { x: 44, y: 16, w: 272, r: -1, pin: [64, 28] },
    now: [
      { x: 28, y: 218, w: 236, r: -2.4, pin: [146, 230] },
      { x: 98, y: 494, w: 236, r: 2, pin: [216, 506] },
    ],
    side: { x: 128, y: 858, w: 204, r: 2.2, pin: [148, 870] },
    past: pastSpots,
    gig: { x: 22, y: 1572 + d, w: 300, r: -1.2, pin: [292, 1585 + d] },
    flyer: { x: 22, y: 1850 + d, w: 250, r: 1, pin: [40, 1863 + d] },
    more,
    spool: { x: 300, y: 2210 + d, size: 166 },
    bare: ring,
    tape: [
      { text: "now", x: 8, y: 160, r: -5 },
      { text: "on the side", x: 5, y: 1030, r: -4 },
      { text: "before", x: 22, y: 1156, r: -3 },
      { text: "freelance", x: 30, y: 1530 + d, r: -2 },
    ],
    strings: [
      { id: "now", group: "now", width: 4.8, knots: lasso([298, 24], ring, [[334, 52], [336, 124]]) },
      {
        id: "side",
        group: "side",
        width: 4.4,
        knots: [
          { at: [14, 776], wrap: -1 },
          {
            at: [148, 870],
            via: [
              [20, 850],
              [62, 932],
              [72, 984],
              [40, 996],
              [26, 958],
              [58, 912],
              [104, 876],
            ],
            wrap: 2,
          },
        ],
      },
      {
        id: "past",
        group: "past",
        width: 4,
        tone: "faded",
        frayed: true,
        knots: [
          { at: [346, 782], wrap: 1 },
          { at: pastSpots[0].pin, via: [[345, 900], [346, 1110]], wrap: 1 },
          ...pastSpots.slice(1).map<Knot>((p) => ({ at: p.pin, sag: 7, wrap: -1 })),
          { at: more.pin, sag: 1, wrap: -1 },
          three
            ? { at: [186, 1842], via: [[168, 1812]] }
            : { at: [206, 1550], via: [[190, 1522]] },
        ],
      },
      {
        id: "gig",
        group: "gig",
        width: 4.4,
        knots: [
          { at: [346, 782], wrap: -1 },
          { at: [292, 1585 + d], via: [[353, 960], [353, 1300], [351, 1490 + d], [336, 1566 + d]], wrap: 2 },
          { at: [254, 1867 + d], via: [[338, 1660 + d], [344, 1776 + d], [312, 1848 + d]], wrap: 1 },
          { at: [40, 1863 + d], sag: 7, wrap: 1 },
        ],
      },
      {
        id: "spool",
        group: "gig",
        width: 4.4,
        knots: [
          { at: [254, 1867 + d], wrap: 1 },
          { at: [318, 2186 + d], via: [[306, 1930 + d], [300, 2040 + d], [342, 2130 + d]] },
        ],
      },
    ],
  };
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function WorkCase({ work }: { work: WorkData }) {
  const current = work.current.filter((x) => !x.open);
  const now = current.filter((x) => !x.side);
  const side = current.filter((x) => x.side);
  // The board is composed for two roles now and one on the side. Past that,
  // the route map takes any number.
  if (now.length > 2 || side.length > 1) return <WorkRoute work={work} />;
  return (
    <CaseBoard
      now={now}
      side={side[0]}
      past={work.past.slice(0, 3)}
      open={work.current.find((x) => x.open)}
    />
  );
}

function CaseBoard({
  now,
  side,
  past,
  open,
}: {
  now: WorkItem[];
  side?: WorkItem;
  past: WorkItem[];
  open?: WorkItem;
}) {
  const corkRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ k: number; phone: boolean } | null>(null);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState<Group | null>(null);
  const [plucks, setPlucks] = useState<Record<Group, number>>({ now: 0, side: 0, past: 0, gig: 0 });

  // Both boards are fixed for a given number of past roles.
  const [boards] = useState(() => ({ wide: wide(past.length), narrow: narrow(past.length) }));

  useIsoLayoutEffect(() => {
    const el = corkRef.current;
    if (!el) return;
    const measure = () => {
      const phone = window.matchMedia("(max-width: 819px)").matches;
      const b = phone ? boards.narrow : boards.wide;
      setFit({ k: Math.min(phone ? 1.5 : 1, el.clientWidth / b.w), phone });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [boards]);

  useEffect(() => {
    const el = corkRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const b = fit?.phone ? boards.narrow : boards.wide;
  const k = fit?.k ?? 1;

  const hold = (g: Group) => ({
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setActive(g);
      setPlucks((p) => ({ ...p, [g]: p[g] + 1 }));
    },
    onPointerLeave: () => setActive(null),
  });
  const cls = (g: Group) => (active && active !== g ? " is-dim" : "");

  // Every pin on the board: one through each piece, plus the bare ones.
  const flyerRight: XY = fit?.phone
    ? [254, boards.narrow.flyer.pin[1] + 4]
    : [1058, 503];
  const pins: XY[] = [
    b.github.pin,
    b.more.pin,
    fit?.phone ? [298, 24] : [702, 515],
    ...now.map((_, i) => b.now[i].pin),
    ...(side ? [b.side.pin] : []),
    ...past.map((_, i) => b.past[i].pin),
    ...(open ? [b.gig.pin, b.flyer.pin, flyerRight] : []),
    ...b.bare,
  ];

  return (
    <div className={`wk-k ${marker.variable}`}>
      <div className="wk-k-frame">
        <span className="wk-k-rail t" aria-hidden />
        <span className="wk-k-rail b" aria-hidden />
        <span className="wk-k-rail l" aria-hidden />
        <span className="wk-k-rail r" aria-hidden />
        <div
          className="wk-k-cork"
          ref={corkRef}
          style={{ height: b.h * k, ["--k" as string]: k }}
        >
          <div
            className={`wk-k-stage${fit ? " is-fit" : ""}`}
            style={{
              width: b.w,
              height: b.h,
              transform: `scale(${k})`,
              marginLeft: `calc((100% - ${b.w * k}px) / 2)`,
            }}
          >
            <a
              className="wk-k-piece wk-k-gh"
              style={place(b.github)}
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="wk-k-gh-face">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/work/board/github-avatar.webp" alt="Md Rehan Mollick" width={96} height={96} />
              <svg viewBox="0 0 16 16" aria-hidden>
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
              </span>
              <span className="wk-k-gh-text">
                <span className="wk-k-gh-name">Md Rehan Mollick</span>
                <span className="wk-k-gh-user">rehanmollick ↗</span>
              </span>
            </a>

            {now.map((it, i) => (
              <Print key={it.id} item={it} spot={b.now[i]} className={cls("now")} on={hold("now")} />
            ))}
            {side && (
              <Print item={side} spot={b.side} className={` is-side${cls("side")}`} on={hold("side")} />
            )}
            {past.map((it, i) => (
              <Print key={it.id} item={it} spot={b.past[i]} className={` is-past${cls("past")}`} on={hold("past")} />
            ))}

            {open?.gig && (
              <div className={`wk-k-piece wk-k-gig${cls("gig")}`} style={place(b.gig)} {...hold("gig")}>
                <span className="wk-k-gig-k">Last gig · {open.gig.when}</span>
                <span className="wk-k-gig-name">{open.gig.name}</span>
                <ChatSketch />
                <span className="wk-k-gig-line">{open.gig.line}</span>
                <span className="wk-k-gig-stats">{open.gig.stats.join(" · ")}</span>
              </div>
            )}
            {open && <Flyer spot={b.flyer} className={cls("gig")} on={hold("gig")} />}

            <a
              className="wk-k-piece wk-k-more"
              style={place(b.more)}
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Further back: LinkedIn ↗
            </a>

            {b.tape.map((t) => (
              <span
                key={t.text}
                className="wk-k-tape"
                style={{ left: t.x, top: t.y, transform: `rotate(${t.r}deg)` }}
              >
                {t.text}
              </span>
            ))}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="wk-k-spool"
              src="/work/board/spool.webp"
              alt=""
              style={{
                left: b.spool.x - b.spool.size / 2,
                top: b.spool.y - b.spool.size / 2,
                width: b.spool.size,
                height: b.spool.size,
              }}
            />

            {fit &&
              b.strings.map((s) => (
                <Twine
                  key={`${fit.phone}-${s.id}`}
                  spec={s}
                  scale={k}
                  shown={shown}
                  pluck={plucks[s.group]}
                  dim={active !== null && active !== s.group}
                />
              ))}

            {pins.map(([x, y], i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                className="wk-k-pin3d"
                src={`/work/board/pin-${((i * 3) % 4) + 1}.webp`}
                alt=""
                style={{ left: x - 33, top: y - 33 }}
              />
            ))}
          </div>
          <span className="wk-k-light" aria-hidden />
        </div>
      </div>
      <LineAnchor />
    </div>
  );
}

/** Position a piece, tilted about its own pin. */
function place(s: Spot): CSSProperties {
  return {
    left: s.x,
    top: s.y,
    width: s.w,
    transform: `rotate(${s.r}deg)`,
    transformOrigin: `${s.pin[0] - s.x}px ${s.pin[1] - s.y}px`,
  };
}

function Print({
  item,
  spot,
  className,
  on,
}: {
  item: WorkItem;
  spot: Spot;
  className: string;
  on: object;
}) {
  const Tag = item.href ? "a" : "div";
  return (
    <Tag className={`wk-k-piece wk-k-print${className}`} style={place(spot)} {...linkProps(item)} {...on}>
      <span className="wk-k-photo">
        <WorkShot item={item} />
      </span>
      <span className="wk-k-cap">
        <WorkLogo item={item} className="wk-k-logo" />
        <span className="wk-k-who">
          <span className="wk-k-name">{item.name}</span>
          <span className="wk-k-role">{item.role}</span>
        </span>
      </span>
      {item.line && <span className="wk-k-line">{item.line}</span>}
      <span className="wk-k-foot">
        <span>{item.period}</span>
        {item.hrefLabel && <span className="wk-k-link">{item.hrefLabel} ↗</span>}
      </span>
    </Tag>
  );
}

/** Pen sketch of the gig: a chat scrolling by, one stretch of it circled. */
function ChatSketch() {
  return (
    <svg className="wk-k-sketch" viewBox="0 0 240 52" aria-hidden>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          className="ink"
          d="M4 12c9-2 17 1 27 0M4 24c14-2 26 1 41-1M4 36c8-1 13 1 21 0M4 47c12-1 22 1 34 0M58 44c8-1 12-3 17-4s9 3 14 2 8-5 12-4 6 4 10 3c5-2 6-29 11-30s5 24 9 27 7-3 11-2 8 4 12 3 8-2 14-2"
        />
        <path className="red" d="M124 4c-13 0-17 14-16 25s9 19 18 18 14-13 13-25-5-19-17-17" />
        <path className="ink" d="M146 18c12-5 22-6 33-2M173 11l7 5-7 5" />
        <path className="ink" d="M190 5c13-1 27-1 43 0 1 10 1 21 0 33-15 1-28 1-43 0-1-11-1-22 0-33Z" />
        <path className="red" d="M206 14c5 2 10 5 15 8-5 3-10 5-15 8-1-5-1-11 0-16Z" />
      </g>
    </svg>
  );
}

const TABS = 7;

/** Tear-off flyer. Pull a tab: it comes away and my email is on your clipboard. */
function Flyer({ spot, className, on }: { spot: Spot; className: string; on: object }): ReactNode {
  // Someone already took one.
  const [torn, setTorn] = useState<number[]>([4]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2600);
    return () => window.clearTimeout(t);
  }, [copied, torn]);

  const tear = (i: number) => {
    navigator.clipboard
      ?.writeText(WORK_EMAIL)
      .then(() => setCopied(true))
      .catch(() => undefined);
    setTorn((t) => [...t, i]);
    // The last one gone: pin up a fresh strip.
    if (torn.length >= TABS - 1) window.setTimeout(() => setTorn([]), 1600);
  };

  return (
    <div className={`wk-k-piece wk-k-flyer${className}`} style={place(spot)} {...on}>
      <div className="wk-k-flyer-sheet">
        <span className="wk-k-flyer-head">Need something built?</span>
        <span className="wk-k-flyer-line">I take on paid projects. Tear off my email.</span>
        <a className="wk-k-flyer-mail" href={`mailto:${WORK_EMAIL}`}>
          or just write to me ↗
        </a>
      </div>
      <div className="wk-k-tabs">
        {Array.from({ length: TABS }, (_, i) => (
          <button
            key={i}
            type="button"
            className={`wk-k-tab${torn.includes(i) ? " is-torn" : ""}`}
            onClick={() => tear(i)}
            disabled={torn.includes(i)}
            aria-label={`Tear off a tab and copy ${WORK_EMAIL}`}
            style={{ ["--lean" as string]: `${[-1.2, 0.8, -0.5, 1.6, -1, 0.6, 1.9][i]}deg` }}
          >
            <span>{WORK_EMAIL}</span>
          </button>
        ))}
      </div>
      <span className={`wk-k-copied${copied ? " is-on" : ""}`} role="status">
        {copied ? "Email copied" : ""}
      </span>
    </div>
  );
}
