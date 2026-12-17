"use client";

// Posters: bills wheatpasted along a tiled station wall, mostly picture.
// Freelance is the tear-off flyer: every tab carries the email, one is
// already gone. Past roles are the older bills lower down the wall: smaller,
// sun-faded, half papered over.

import type { WorkData, WorkItem } from "@/lib/workShared";
import { LINKEDIN_URL, WORK_EMAIL } from "@/lib/workShared";
import {
  LineAnchor,
  WorkLogo,
  WorkShot,
  linkProps,
  useCopyEmail,
} from "./WorkShared";

const TILTS = [-1.4, 0.9, -0.7, 1.3];
const OLD_TILTS = [1.6, -1.2, 0.8, -1.8];
const TABS = 6;
// The flyer has been on the wall a while: tab 3 is already torn off.
const TORN = 2;

export default function WorkPosters({ work }: { work: WorkData }) {
  const { current, past } = work;
  return (
    <div className="wk-b">
      <div className="wk-b-wall">
        <div className="wk-b-sign">NOW SERVING</div>
        <ul className="wk-b-row">
          {current.map((it, i) => (
            <li
              key={it.id}
              className="wk-b-slot"
              style={{ ["--tilt" as string]: `${TILTS[i % TILTS.length]}deg` }}
            >
              {it.open ? <Flyer item={it} /> : <Poster item={it} />}
            </li>
          ))}
        </ul>
        <p className="wk-b-swipe" aria-hidden>
          SWIPE THE WALL · {current.length} BILLS →
        </p>

        {past.length > 0 && (
          <div className="wk-b-past">
            <p className="wk-b-past-label">PREVIOUSLY ON THIS WALL</p>
            <ul className="wk-b-past-row">
              {past.map((it, i) => (
                <li
                  key={it.id}
                  className="wk-b-slot"
                  style={{
                    ["--tilt" as string]: `${OLD_TILTS[i % OLD_TILTS.length]}deg`,
                  }}
                >
                  <OldBill item={it} />
                </li>
              ))}
              <li className="wk-b-slot wk-b-sticker-slot">
                <a
                  className="wk-b-sticker"
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  FULL LIST ON LINKEDIN ↗
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
      <LineAnchor />
    </div>
  );
}

function Poster({ item }: { item: WorkItem }) {
  return (
    <a className="wk-b-poster" {...linkProps(item)}>
      <span className="wk-b-tape l" aria-hidden />
      <span className="wk-b-tape r" aria-hidden />
      <span className="wk-b-role">{item.role}</span>
      <span className="wk-b-art">
        <WorkShot item={item} />
        <WorkLogo item={item} className="wk-b-logo" />
      </span>
      <span className="wk-b-name">{item.name}</span>
      <span className="wk-b-line">{item.line}</span>
      {item.hrefLabel && <span className="wk-b-link">{item.hrefLabel} ↗</span>}
    </a>
  );
}

/** A past role: a smaller, faded bill with the dates where the tape was. */
function OldBill({ item }: { item: WorkItem }) {
  const Tag = item.href ? "a" : "div";
  return (
    <Tag className="wk-b-poster wk-b-old" {...linkProps(item)}>
      <span className="wk-b-art">
        <WorkShot item={item} />
        <WorkLogo item={item} className="wk-b-logo" />
      </span>
      <span className="wk-b-name">{item.name}</span>
      <span className="wk-b-old-role">{item.role}</span>
      <span className="wk-b-line">{item.line}</span>
      <span className="wk-b-old-date">{item.period}</span>
    </Tag>
  );
}

function Flyer({ item }: { item: WorkItem }) {
  const { copied, copy } = useCopyEmail(WORK_EMAIL);
  return (
    <div className="wk-b-poster wk-b-flyer">
      <span className="wk-b-tape l" aria-hidden />
      <span className="wk-b-tape r" aria-hidden />
      <span className="wk-b-role">{item.role}</span>
      {item.shot ? (
        <span className="wk-b-art">
          <WorkShot item={item} />
        </span>
      ) : (
        <span className="wk-b-flyer-head">
          Got something
          <br />
          to build?
        </span>
      )}
      <span className="wk-b-name">{item.name}</span>
      <span className="wk-b-line">{item.line} Take a tab.</span>
      <a className="wk-b-link" href={item.href ?? `mailto:${WORK_EMAIL}`}>
        Email me ↗
      </a>
      <div
        className="wk-b-tabs"
        role="group"
        aria-label="Tear off a tab to copy my email"
      >
        {Array.from({ length: TABS }).map((_, i) =>
          i === TORN ? (
            <span key={i} className="wk-b-tab torn" aria-hidden />
          ) : (
            <button
              key={i}
              type="button"
              className="wk-b-tab"
              onClick={copy}
              aria-label={`Copy ${WORK_EMAIL}`}
            >
              <span>{copied ? "COPIED ✓" : WORK_EMAIL}</span>
            </button>
          ),
        )}
      </div>
    </div>
  );
}
