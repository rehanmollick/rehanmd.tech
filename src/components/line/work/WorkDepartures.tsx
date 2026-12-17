"use client";

// Departures: a split-flap board, one row a role. Current roles run ON TIME,
// freelance is NOW BOARDING, past roles have ARRIVED and sit dimmer below.
// Beside the board hangs the platform screen: it shows the selected row's
// front page with its logo, line and link. Hover or tap a row to change it.
// Nothing on the board blinks or loops.

import { useState } from "react";
import type { WorkData, WorkItem } from "@/lib/workShared";
import { LINKEDIN_URL, WORK_EMAIL } from "@/lib/workShared";
import {
  LineAnchor,
  WorkLogo,
  WorkShot,
  linkProps,
  useCopyEmail,
} from "./WorkShared";

function status(item: WorkItem): {
  text: string;
  tone: "on" | "open" | "done";
} {
  if (item.open) return { text: "NOW BOARDING", tone: "open" };
  if (item.end) return { text: "ARRIVED", tone: "done" };
  return { text: "ON TIME", tone: "on" };
}

/** "OCT 2026" -> "OCT 26"; past rows show the year they ended. */
function when(item: WorkItem): string {
  if (item.open) return "OPEN";
  if (item.end) return item.end.slice(0, 4);
  const [m, y] = item.since.split(" ");
  return `${m} ${y.slice(2)}`;
}

/** Text as flap cells, padded to the column width like a real board. */
function Flaps({
  text,
  width,
  className,
}: {
  text: string;
  width: number;
  className?: string;
}) {
  const chars = text
    .toUpperCase()
    .padEnd(width, " ")
    .slice(0, Math.max(width, text.length))
    .split("");
  return (
    <span
      className={`wk-d-flaps${className ? ` ${className}` : ""}`}
      aria-label={text}
    >
      {chars.map((c, i) => (
        <span key={i} className="wk-d-flap" aria-hidden>
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
}

export default function WorkDepartures({ work }: { work: WorkData }) {
  const rows = [...work.current, ...work.past];
  const [sel, setSel] = useState(rows[0]?.id);
  const selected = rows.find((r) => r.id === sel) ?? rows[0];
  const nameWidth = Math.max(...rows.map((r) => r.name.length));

  if (!selected) return <LineAnchor />;

  return (
    <div className="wk-d">
      <div className="wk-d-frame">
        <div className="wk-d-board">
          <div className="wk-d-head">
            <span className="wk-d-title">DEPARTURES</span>
            <span className="wk-d-sub">PLATFORM 1 · WORK</span>
          </div>
          <div className="wk-d-cols" aria-hidden>
            <span>SINCE</span>
            <span>DESTINATION</span>
            <span>STATUS</span>
          </div>
          <ul className="wk-d-rows" role="list">
            {rows.map((it, i) => {
              const st = status(it);
              const firstPast = it.end && !rows[i - 1]?.end;
              return (
                <li
                  key={it.id}
                  className={firstPast ? "wk-d-li is-first-past" : "wk-d-li"}
                >
                  <button
                    type="button"
                    className={`wk-d-row tone-${st.tone}${it.id === selected.id ? " is-sel" : ""}`}
                    aria-pressed={it.id === selected.id}
                    aria-controls="wk-d-screen"
                    onClick={() => setSel(it.id)}
                    onMouseEnter={() => setSel(it.id)}
                    onFocus={() => setSel(it.id)}
                  >
                    <Flaps text={when(it)} width={6} className="wk-d-when" />
                    <span className="wk-d-dest">
                      <WorkLogo item={it} className="wk-d-logo" />
                      <span className="wk-d-dest-text">
                        <Flaps
                          text={it.name}
                          width={nameWidth}
                          className="wk-d-name"
                        />
                        <span className="wk-d-role">{it.role}</span>
                      </span>
                    </span>
                    <span className={`wk-d-status tone-${st.tone}`}>
                      {st.text}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <a
            className="wk-d-more"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            EARLIER SERVICES · FULL LIST ON LINKEDIN ↗
          </a>
        </div>

        <Screen item={selected} rows={rows} />
      </div>
      <LineAnchor />
    </div>
  );
}

function Screen({ item, rows }: { item: WorkItem; rows: WorkItem[] }) {
  const { copied, copy } = useCopyEmail(WORK_EMAIL);
  return (
    <div className="wk-d-screen-wrap">
      <span className="wk-d-hanger l" aria-hidden />
      <span className="wk-d-hanger r" aria-hidden />
      <div id="wk-d-screen" className="wk-d-screen" aria-live="polite">
        {item.open ? (
          <div className="wk-d-open">
            <span className="wk-d-open-kicker">
              NOW BOARDING · YOUR PROJECT
            </span>
            <span className="wk-d-open-head">Got something to build?</span>
            <span className="wk-d-open-line">{item.line}</span>
            <span className="wk-d-open-email">{WORK_EMAIL}</span>
            <span className="wk-d-open-actions">
              <button type="button" className="wk-d-btn" onClick={copy}>
                {copied ? "COPIED ✓" : "COPY EMAIL"}
              </button>
              <a className="wk-d-btn is-ghost" href={`mailto:${WORK_EMAIL}`}>
                EMAIL ME ↗
              </a>
            </span>
          </div>
        ) : (
          <>
            <span className="wk-d-chrome" aria-hidden>
              <span className="wk-d-url">{item.hrefLabel ?? item.name}</span>
            </span>
            {/* Every front page is stacked here and cross-faded, so switching
                rows never waits on a download. */}
            <span className="wk-d-shot">
              {rows
                .filter((r) => !r.open)
                .map((r) => (
                  <span
                    key={r.id}
                    className={`wk-d-shot-layer${r.id === item.id ? " is-on" : ""}`}
                  >
                    <WorkShot item={r} />
                  </span>
                ))}
            </span>
          </>
        )}
      </div>
      <div className="wk-d-plate">
        <WorkLogo item={item} className="wk-d-plate-logo" />
        <span className="wk-d-plate-text">
          <span className="wk-d-plate-name">{item.name}</span>
          <span className="wk-d-plate-meta">
            {item.open ? item.role : `${item.role} · ${item.period}`}
          </span>
          {!item.open && item.line && (
            <span className="wk-d-plate-line">{item.line}</span>
          )}
        </span>
        {!item.open && item.href && (
          <a className="wk-d-visit" {...linkProps(item)}>
            {item.hrefLabel} ↗
          </a>
        )}
      </div>
    </div>
  );
}
