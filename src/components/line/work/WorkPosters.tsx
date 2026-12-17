"use client";

// Variant B: platform posters. Four bills wheatpasted along a tiled station
// wall, mostly picture. Freelance is the tear-off flyer: every tab carries
// the email, one is already gone.

import type { WorkItem } from "@/lib/workShared";
import { WORK_EMAIL } from "@/lib/workShared";
import { LineAnchor, WorkLogo, WorkShot, useCopyEmail } from "./WorkShared";

const TILTS = [-1.4, 0.9, -0.7, 1.3];
const TABS = 6;
// The flyer has been on the wall a while: tab 3 is already torn off.
const TORN = 2;

export default function WorkPosters({ items }: { items: WorkItem[] }) {
  return (
    <div className="wk-b">
      <div className="wk-b-wall">
        <div className="wk-b-sign">
          <span className="wk-b-sign-dot" aria-hidden />
          <span>NOW SERVING</span>
        </div>
        <ul className="wk-b-row">
          {items.map((it, i) => (
            <li key={it.id} className="wk-b-slot" style={{ ["--tilt" as string]: `${TILTS[i % TILTS.length]}deg` }}>
              {it.open ? <Flyer item={it} /> : <Poster item={it} />}
            </li>
          ))}
        </ul>
        <p className="wk-b-swipe" aria-hidden>
          SWIPE THE WALL · {items.length} BILLS →
        </p>
      </div>
      <LineAnchor />
    </div>
  );
}

function Poster({ item }: { item: WorkItem }) {
  return (
    <a className="wk-b-poster" href={item.href} target="_blank" rel="noopener noreferrer">
      <span className="wk-b-tape l" aria-hidden />
      <span className="wk-b-tape r" aria-hidden />
      <span className="wk-b-role">{item.role}</span>
      <span className="wk-b-art">
        <WorkShot item={item} />
        <WorkLogo item={item} className="wk-b-logo" />
      </span>
      <span className="wk-b-name">{item.name}</span>
      <span className="wk-b-line">{item.line}</span>
      <span className="wk-b-link">{item.hrefLabel} ↗</span>
    </a>
  );
}

function Flyer({ item }: { item: WorkItem }) {
  const { copied, copy } = useCopyEmail(WORK_EMAIL);
  return (
    <div className="wk-b-poster wk-b-flyer">
      <span className="wk-b-tape l" aria-hidden />
      <span className="wk-b-tape r" aria-hidden />
      <span className="wk-b-role">{item.role}</span>
      <span className="wk-b-art">
        <WorkShot item={item} />
      </span>
      <span className="wk-b-name">{item.name}</span>
      <span className="wk-b-line">Got something to build? Take a tab.</span>
      <a className="wk-b-link" href={item.href}>
        Email me ↗
      </a>
      <div className="wk-b-tabs" role="group" aria-label="Tear off a tab to copy my email">
        {Array.from({ length: TABS }).map((_, i) =>
          i === TORN ? (
            <span key={i} className="wk-b-tab torn" aria-hidden />
          ) : (
            <button key={i} type="button" className="wk-b-tab" onClick={copy} aria-label={`Copy ${WORK_EMAIL}`}>
              <span>{copied ? "COPIED ✓" : WORK_EMAIL}</span>
            </button>
          ),
        )}
      </div>
    </div>
  );
}
