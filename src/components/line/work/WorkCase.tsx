"use client";

// a1 · Case board. The detective's wall, about me: my photo pinned in the
// middle as the subject, every role around it as a piece of evidence, red
// yarn from the subject to each one. Each role's logo is a pinback button,
// and that button is the pin holding the print up. A manila tag hangs off
// every string with its dates. Past roles are smaller, faded, stamped FILED.
// Freelance is the WANTED poster.
//
// Desktop is a hand-placed 1120x920 board, scaled to fit the column. Hover a
// piece and its string tightens while the rest go quiet. Phones: the pieces
// go two to a row under the subject, still strung to it.

import { useMemo, useRef, useState } from "react";
import type { WorkData, WorkItem } from "@/lib/workShared";
import { LINKEDIN_URL, WORK_EMAIL } from "@/lib/workShared";
import { LineAnchor, WorkShot, linkProps, useCopyEmail } from "./WorkShared";
import {
  Yarn,
  naturalSag,
  sagPath,
  sagPoint,
  useFitStage,
  usePins,
  tagSpot,
  type Strand,
} from "./yarn";

const DESIGN = { w: 1120, h: 940 };
const SUBJECT_PHOTO = "/work/subject.webp";

interface Slot {
  x: number;
  y: number;
  w: number;
  r: number;
}
const NOW_SLOTS: Slot[] = [
  { x: 44, y: 96, w: 262, r: -2.4 },
  { x: 429, y: 30, w: 262, r: 1.3 },
  { x: 818, y: 70, w: 262, r: 2.1 },
];
const SUBJECT_SLOT: Slot = { x: 462, y: 452, w: 196, r: -1.6 };
const OPEN_SLOT: Slot = { x: 840, y: 492, w: 238, r: -2.2 };
const PAST_SLOTS: Slot[] = [
  { x: 60, y: 506, w: 198, r: 2.6 },
  { x: 262, y: 612, w: 190, r: -2.3 },
];
const NOTE_SLOT: Slot = { x: 512, y: 812, w: 178, r: 1.8 };

function slotStyle(s: Slot | undefined) {
  if (!s) return undefined;
  return {
    ["--x" as string]: `${s.x}px`,
    ["--y" as string]: `${s.y}px`,
    ["--w" as string]: `${s.w}px`,
    ["--r" as string]: `${s.r}deg`,
  };
}

export default function WorkCase({ work }: { work: WorkData }) {
  const now = work.current.filter((x) => !x.open);
  const open = work.current.find((x) => x.open);
  const past = work.past;
  // The hand-placed board has room for three roles now and two before; more
  // than that and every width uses the stacked layout.
  const fits =
    now.length <= NOW_SLOTS.length && past.length <= PAST_SLOTS.length;

  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scale = useFitStage(outerRef, stageRef, DESIGN, fits ? 900 : 99999);
  const geo = usePins(stageRef, [scale]);
  const [active, setActive] = useState<string | null>(null);

  const order = useMemo(
    () => [
      "subject",
      ...now.map((x) => x.id),
      ...(open ? [open.id] : []),
      ...past.map((x) => x.id),
    ],
    [now, open, past],
  );
  const pastIds = useMemo(() => new Set(past.map((x) => x.id)), [past]);
  const tagText = useMemo(() => {
    const m: Record<string, string> = {};
    for (const it of [...now, ...past]) m[it.id] = it.period;
    if (open) m[open.id] = "OPEN NOW";
    return m;
  }, [now, open, past]);

  const { strands, tags } = useMemo(() => {
    const strands: Strand[] = [];
    const tags: {
      id: string;
      x: number;
      y: number;
      text: string;
      past: boolean;
    }[] = [];
    if (!geo) return { strands, tags };
    const hub = geo.pins.subject;
    if (!hub) return { strands, tags };
    const rects = Object.values(geo.cards);
    const state = (id: string) =>
      active === null || active === "subject"
        ? undefined
        : active === id
          ? "lit"
          : "dim";

    // One string from the subject out to each piece, on every layout. The
    // tags with dates only hang on the full board; on phones the dates are
    // printed on the pieces.
    for (const id of order.slice(1)) {
      const p = geo.pins[id];
      if (!p) continue;
      const sag = naturalSag(hub, p, 0.06, 34);
      strands.push({
        id,
        d: sagPath(hub, p, sag),
        tone: pastIds.has(id) ? "old" : "red",
        state: state(id) as Strand["state"],
      });
      if (scale === null) continue;
      const t0 = tagSpot(hub, p, sag, rects, 30, 10) ?? 0.5;
      // The tag (about 132x32, hanging just under the string) must clear
      // every piece and every tag already hung. Search out from the
      // preferred spot in both directions along the string; if nowhere is
      // clear, the piece prints its own dates instead.
      const len = Math.hypot(p.x - hub.x, p.y - hub.y) || 1;
      const step = 8 / len;
      const clear = (t: number) => {
        const at = sagPoint(hub, p, sag, t);
        const box = { x: at.x - 66, y: at.y + 8, w: 132, h: 32 };
        const hit = (q: { x: number; y: number; w: number; h: number }) =>
          box.x < q.x + q.w &&
          box.x + box.w > q.x &&
          box.y < q.y + q.h &&
          box.y + box.h > q.y;
        return (
          !rects.some(hit) &&
          !tags.some((g) => hit({ x: g.x - 66, y: g.y + 8, w: 132, h: 32 }))
        );
      };
      let found: number | null = null;
      for (let k = 0; k < 120 && found === null; k++) {
        for (const t of [t0 - k * step, t0 + k * step]) {
          if (t > 0.05 && t < 0.95 && clear(t)) {
            found = t;
            break;
          }
        }
      }
      if (found !== null) {
        const q = sagPoint(hub, p, sag, found);
        tags.push({
          id,
          x: q.x,
          y: q.y,
          text: tagText[id],
          past: pastIds.has(id),
        });
      }
    }
    return { strands, tags };
  }, [geo, scale, order, pastIds, tagText, active]);

  const tagged = new Set(tags.map((t) => t.id));

  const focus = (id: string | null): FocusProps => ({
    onMouseEnter: () => setActive(id),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(id),
    onBlur: () => setActive(null),
  });

  return (
    <div className="wk-k">
      <div className="wk-k-frame">
        <div
          className={`wk-k-board${fits ? "" : " is-flow"}${active ? " has-active" : ""}`}
          ref={outerRef}
        >
          <div className="wk-k-stage" ref={stageRef}>
            <span className="wk-k-lamp" aria-hidden />
            <div className="wk-k-folder" aria-hidden>
              <span>CASE FILE</span> Nº 07 · WORK
            </div>

            {geo && (
              <Yarn
                strands={strands}
                w={geo.w}
                h={geo.h}
                className="wk-k-yarn"
                lift={6}
              />
            )}

            <figure
              className="wk-k-card wk-k-subject"
              data-card="subject"
              style={slotStyle(SUBJECT_SLOT)}
              {...focus("subject")}
            >
              <span className="wk-k-pin" data-pin="subject" aria-hidden />
              <span className="wk-k-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SUBJECT_PHOTO}
                  alt="Md Rehan Mollick"
                  loading="lazy"
                />
              </span>
              <figcaption>
                <span className="wk-k-subject-k">SUBJECT</span>
                <span className="wk-k-subject-name">Md Rehan Mollick</span>
                <span className="wk-k-subject-seen">
                  LAST SEEN · AUSTIN, TX
                </span>
              </figcaption>
            </figure>

            {now.map((it, i) => (
              <Evidence
                key={it.id}
                tagged={tagged.has(it.id)}
                item={it}
                slot={fits ? NOW_SLOTS[i] : undefined}
                focus={focus(it.id)}
                active={active}
              />
            ))}
            {open && (
              <Wanted
                item={open}
                slot={fits ? OPEN_SLOT : undefined}
                focus={focus(open.id)}
                active={active}
              />
            )}
            {past.map((it, i) => (
              <Evidence
                key={it.id}
                tagged={tagged.has(it.id)}
                item={it}
                slot={fits ? PAST_SLOTS[i] : undefined}
                focus={focus(it.id)}
                active={active}
                past
              />
            ))}

            <a
              className="wk-k-card wk-k-note"
              data-card="note"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={slotStyle(fits ? NOTE_SLOT : undefined)}
            >
              <span className="wk-k-pin is-blue" aria-hidden />
              <span className="wk-k-note-k">MORE ON FILE</span>
              <span className="wk-k-note-body">
                Every role, start to finish, on LinkedIn.
              </span>
              <span className="wk-k-note-link">linkedin ↗</span>
            </a>

            {tags.map((t) => (
              <span
                key={t.id}
                className={`wk-k-tag${t.past ? " is-past" : ""}${active && active !== "subject" ? (active === t.id ? " is-lit" : " is-dim") : ""}`}
                style={{ left: t.x, top: t.y }}
                aria-hidden
              >
                <span>{t.text}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <LineAnchor />
    </div>
  );
}

interface FocusProps {
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onFocus: () => void;
  onBlur: () => void;
}

function dimClass(id: string, active: string | null) {
  if (!active || active === "subject") return "";
  return active === id ? " is-lit" : " is-dim";
}

function Evidence({
  item,
  tagged,
  slot,
  focus,
  active,
  past,
}: {
  item: WorkItem;
  /** A tag on its string carries the dates, so the print need not. */
  tagged: boolean;
  slot?: Slot;
  focus: FocusProps;
  active: string | null;
  past?: boolean;
}) {
  const Tag = item.href ? "a" : "div";
  return (
    <Tag
      className={`wk-k-card wk-k-evidence${past ? " is-past" : ""}${tagged ? " has-tag" : ""}${dimClass(item.id, active)}`}
      data-card={item.id}
      style={slotStyle(slot)}
      {...linkProps(item)}
      {...focus}
    >
      <Button item={item} />
      <span className="wk-k-photo">
        <WorkShot item={item} />
        {past && item.end && (
          <span className="wk-k-filed" aria-hidden>
            FILED
            <small>{item.period}</small>
          </span>
        )}
      </span>
      <span className="wk-k-cap">
        <span className="wk-k-name">{item.name}</span>
        <span className="wk-k-role">{item.role}</span>
        {item.line && <span className="wk-k-line">{item.line}</span>}
        <span className="wk-k-foot">
          <span className="wk-k-when">{item.period}</span>
          {item.hrefLabel && (
            <span className="wk-k-link">{item.hrefLabel} ↗</span>
          )}
        </span>
      </span>
    </Tag>
  );
}

/** The logo as a pinback button. It is the pin: the string ties on here. */
function Button({ item }: { item: WorkItem }) {
  return (
    <span className="wk-k-button" data-pin={item.id} aria-hidden>
      {item.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.logo} alt="" loading="lazy" />
      ) : (
        <span className="wk-k-button-mono">
          {item.name
            .split(/\s+/)
            .map((w) => w[0])
            .join("")
            .slice(0, 2)}
        </span>
      )}
    </span>
  );
}

function Wanted({
  item,
  slot,
  focus,
  active,
}: {
  item: WorkItem;
  slot?: Slot;
  focus: FocusProps;
  active: string | null;
}) {
  const { copied, copy } = useCopyEmail(WORK_EMAIL);
  return (
    <div
      className={`wk-k-card wk-k-wanted${dimClass(item.id, active)}`}
      data-card={item.id}
      style={slotStyle(slot)}
      {...focus}
    >
      <span className="wk-k-pin" data-pin={item.id} aria-hidden />
      <span className="wk-k-wanted-head">WANTED</span>
      <span className="wk-k-wanted-sub">your next build</span>
      <span className="wk-k-wanted-rule" aria-hidden />
      <span className="wk-k-wanted-body">{item.line}</span>
      <span className="wk-k-wanted-k">REPORT TO</span>
      <span className="wk-k-wanted-email">
        {WORK_EMAIL.split("@")[0]}@<wbr />
        {WORK_EMAIL.split("@")[1]}
      </span>
      <span className="wk-k-wanted-actions">
        <button type="button" className="wk-k-btn" onClick={copy}>
          {copied ? "COPIED ✓" : "COPY EMAIL"}
        </button>
        <a className="wk-k-btn is-ghost" href={`mailto:${WORK_EMAIL}`}>
          EMAIL ME ↗
        </a>
      </span>
    </div>
  );
}
