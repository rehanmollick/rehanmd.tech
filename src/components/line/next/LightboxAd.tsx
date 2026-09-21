"use client";

// Backlit station advertisement panel mounted at the top of the Line.
// Brushed-metal frame, glowing poster that flickers now and then, tiny
// ADVERTISEMENT plate like the real ones. The poster says what's next in
// plain words; a ticket-shaped button copies the email, the other opens
// LinkedIn.

import { useState } from "react";
import "./next.css";
import { copyEmail, EMAIL, HEADLINE, ITEMS, LINKEDIN, SUBHEAD } from "./copy";

export default function LightboxAd() {
  const [copied, setCopied] = useState(false);

  const onEmail = () => {
    copyEmail().then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <div className="lightbox-ad">
      <span className="lb-screw tl" aria-hidden />
      <span className="lb-screw tr" aria-hidden />
      <span className="lb-screw bl" aria-hidden />
      <span className="lb-screw br" aria-hidden />
      <div className="lb-panel">
        <span className="lb-light" aria-hidden />
        <div className="lb-poster">
          <div className="lb-band font-mono">
            <span>NOW BOARDING</span>
            <span>PLATFORM 12</span>
          </div>
          <h3 className="lb-headline font-pixel">{HEADLINE}</h3>
          <p className="lb-sub">{SUBHEAD}</p>
          <div className="lb-grid">
            {ITEMS.map((it) => (
              <div key={it.title} className="lb-cell">
                <span className={`lb-status ${it.status.replace(" ", "-").toLowerCase()} font-mono`}>
                  {it.status}
                </span>
                <b>{it.title}</b>
                <p>{it.body}</p>
              </div>
            ))}
          </div>
          <div className="lb-actions">
            <button type="button" className="ticket-btn" onClick={onEmail}>
              <span className="ticket-btn-stub font-mono">ADMIT ONE</span>
              <span className="ticket-btn-main font-pixel">
                {copied ? "COPIED" : "EMAIL ME"}
              </span>
            </button>
            <a
              className="ticket-btn alt"
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="ticket-btn-stub font-mono">TRANSFER</span>
              <span className="ticket-btn-main font-pixel">LINKEDIN</span>
            </a>
          </div>
          <div className="lb-fine font-mono">{EMAIL}</div>
        </div>
      </div>
      <span className="lb-plate font-mono">ADVERTISEMENT</span>
    </div>
  );
}
