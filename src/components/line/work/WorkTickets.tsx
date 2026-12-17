"use client";

// Variant C: ticket stubs. Four Orange Line tickets fanned out on the
// counter. The stub carries the mark, the body is the destination, the art
// panel is the work printed on the ticket. Freelance is an open return.

import type { WorkItem } from "@/lib/workShared";
import { WORK_EMAIL } from "@/lib/workShared";
import { LineAnchor, WorkLogo, WorkShot, useCopyEmail } from "./WorkShared";

const TILTS = [-1.6, 1.1, 0.8, -1.2];

export default function WorkTickets({ items }: { items: WorkItem[] }) {
  return (
    <div className="wk-c">
      <ul className="wk-c-fan">
        {items.map((it, i) => (
          <li key={it.id} style={{ ["--tilt" as string]: `${TILTS[i % TILTS.length]}deg` }}>
            {it.open ? <OpenReturn item={it} serial={i + 1} /> : <Ticket item={it} serial={i + 1} />}
          </li>
        ))}
      </ul>
      <LineAnchor />
    </div>
  );
}

function Stub({ item, serial }: { item: WorkItem; serial: number }) {
  return (
    <span className="wk-c-stub">
      <WorkLogo item={item} className="wk-c-logo" />
      <span className="wk-c-since">SINCE {item.since}</span>
      <span className="wk-c-serial">Nº {String(serial).padStart(4, "0")}</span>
    </span>
  );
}

function Ticket({ item, serial }: { item: WorkItem; serial: number }) {
  return (
    <a className="wk-c-ticket" href={item.href} target="_blank" rel="noopener noreferrer">
      <Stub item={item} serial={serial} />
      <span className="wk-c-body">
        <span className="wk-c-label">DESTINATION</span>
        <span className="wk-c-name">{item.name}</span>
        <span className="wk-c-label">CLASS</span>
        <span className="wk-c-role">{item.role}</span>
        <span className="wk-c-line">{item.line}</span>
        <span className="wk-c-board">BOARD ↗ {item.hrefLabel}</span>
      </span>
      <span className="wk-c-art">
        <WorkShot item={item} />
      </span>
      <span className="wk-c-punch" aria-hidden />
    </a>
  );
}

function OpenReturn({ item, serial }: { item: WorkItem; serial: number }) {
  const { copied, copy } = useCopyEmail(WORK_EMAIL);
  return (
    <div className="wk-c-ticket wk-c-open">
      <Stub item={item} serial={serial} />
      <span className="wk-c-body">
        <span className="wk-c-label">DESTINATION</span>
        <span className="wk-c-name">Your project</span>
        <span className="wk-c-label">CLASS</span>
        <span className="wk-c-role">{item.role}</span>
        <span className="wk-c-line">{item.line}</span>
        <span className="wk-c-present">
          <button type="button" onClick={copy}>
            {copied ? "COPIED ✓" : "COPY EMAIL"}
          </button>
          <a href={item.href}>{WORK_EMAIL}</a>
        </span>
      </span>
      <span className="wk-c-art">
        <WorkShot item={item} />
      </span>
      <span className="wk-c-stamp" aria-hidden>
        OPEN
        <br />
        RETURN
      </span>
    </div>
  );
}
