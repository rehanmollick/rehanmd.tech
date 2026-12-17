"use client";

// An old CRT television mounted at the top of the Line, showing where I work
// right now.
// Walnut cabinet, plastic bezel, curved glass with scanlines, two layers
// of animated static, brightness flicker, static bursts, and vertical-hold
// roll bars that sweep down the picture now and then. The picture itself
// never moves. Knobs, grille, and a power light on the side. The picture lists
// current work in plain words; a ticket-shaped button copies the email, the
// other opens LinkedIn.

import { useState } from "react";
import "./next.css";
import {
  BAND_LEFT,
  BAND_RIGHT,
  copyEmail,
  EMAIL,
  HEADLINE,
  ITEMS,
  LINKEDIN,
  SUBHEAD,
} from "./copy";

// The picture. Rendered once for real and once more as an inert copy that
// the tear band clips into: a single fat slab of the picture shoved
// sideways, so the rows inside the band look displaced while everything
// outside it is untouched.
function Picture({
  copied,
  onEmail,
  ghost,
}: {
  copied: boolean;
  onEmail: () => void;
  ghost?: boolean;
}) {
  return (
    <div
      className={`lb-poster crt-picture${ghost ? " ghost" : ""}`}
      aria-hidden={ghost || undefined}
      inert={ghost || undefined}
    >
      <div className="lb-band font-mono">
        <span>{BAND_LEFT}</span>
        <span>{BAND_RIGHT}</span>
      </div>
      <h3 className="lb-headline font-pixel">{HEADLINE}</h3>
      <p className="lb-sub">{SUBHEAD}</p>
      <ul className="lb-grid">
        {ITEMS.map((it) => (
          <li key={it.title} className="lb-cell">
            <span className={`lb-status ${it.tone} font-mono`}>{it.role}</span>
            <b>{it.title}</b>
            <p>{it.body}</p>
            {(it.href || it.since) && (
              <span className="lb-meta font-mono">
                {it.href && (
                  <a
                    href={it.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={ghost ? -1 : 0}
                  >
                    {it.hrefLabel} ↗
                  </a>
                )}
                {it.since && <span>{it.since}</span>}
              </span>
            )}
          </li>
        ))}
      </ul>
      <div className="lb-actions">
        <button type="button" className="ticket-btn" onClick={onEmail} tabIndex={ghost ? -1 : 0}>
          <span className="ticket-btn-stub font-mono">ADMIT ONE</span>
          <span className="ticket-btn-main font-pixel">{copied ? "COPIED" : "EMAIL ME"}</span>
        </button>
        <a
          className="ticket-btn alt"
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={ghost ? -1 : 0}
        >
          <span className="ticket-btn-stub font-mono">TRANSFER</span>
          <span className="ticket-btn-main font-pixel">LINKEDIN</span>
        </a>
      </div>
      <div className="lb-fine font-mono">{EMAIL}</div>
    </div>
  );
}

export default function LightboxAd() {
  const [copied, setCopied] = useState(false);

  const onEmail = () => {
    copyEmail().then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <div className="crt-tv" id="work">
      <div className="crt-cabinet">
        <div className="crt-bezel">
          <div className="crt-screen">
            <Picture copied={copied} onEmail={onEmail} />
            {/* Tear band: one clipped copy of the picture, shoved sideways */}
            <div className="crt-tear" aria-hidden>
              <Picture copied={copied} onEmail={onEmail} ghost />
            </div>
            {/* CRT layers, back to front: scanlines, two static generators,
                blackout layer, glass glare, curved-edge vignette. */}
            <span className="crt-scan" aria-hidden />
            <span className="crt-noise a" aria-hidden />
            <span className="crt-noise b" aria-hidden />
            <span className="crt-flick" aria-hidden />
            <span className="crt-glare" aria-hidden />
            <span className="crt-vignette" aria-hidden />
          </div>
        </div>
        <div className="crt-controls" aria-hidden>
          <span className="crt-grille" />
          <span className="crt-knob big">
            <i />
          </span>
          <span className="crt-knob-label font-mono">CHANNEL</span>
          <span className="crt-knob">
            <i />
          </span>
          <span className="crt-knob-label font-mono">VOLUME</span>
          <span className="crt-led">
            <i />
            <b className="font-mono">ON</b>
          </span>
          <span className="crt-brand font-mono">ORANGE LINE</span>
        </div>
      </div>
      <span className="lb-plate font-mono" aria-hidden>
        NOW SHOWING
      </span>
    </div>
  );
}
