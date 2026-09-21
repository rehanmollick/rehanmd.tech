"use client";

// Option 3: a second glowing board in the arrivals-board style, rows in
// plain words with a status per row and a one-line note.

import { useState } from "react";
import "./next.css";
import { copyEmail, EMAIL, HEADLINE, ITEMS, LINKEDIN } from "./copy";

export default function StatusBoard() {
  const [copied, setCopied] = useState(false);

  const onEmail = () => {
    copyEmail().then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <div className="status-board">
      <div className="sb-inner">
        <span className="sb-scan" aria-hidden />
        <div className="sb-top font-pixel">
          <span>▸ WHAT&apos;S NEXT</span>
          <span className="sb-live">
            <i aria-hidden /> LIVE
          </span>
        </div>
        <div className="sb-headline font-pixel">{HEADLINE}</div>
        {ITEMS.map((it) => (
          <div key={it.title} className="sb-row">
            <span className="sb-title font-pixel">{it.title}</span>
            <span className="sb-note font-mono">{it.body}</span>
            <span className={`sb-status font-pixel ${it.status.replace(" ", "-").toLowerCase()}`}>
              {it.status}
            </span>
          </div>
        ))}
        <div className="sb-foot font-mono">
          <button type="button" onClick={onEmail}>
            {copied ? "COPIED" : `✉ ${EMAIL}`}
          </button>
          <span aria-hidden>·</span>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            ▣ LINKEDIN
          </a>
        </div>
      </div>
    </div>
  );
}
