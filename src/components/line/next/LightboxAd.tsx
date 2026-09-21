"use client";

// An old CRT television mounted at the top of the Line, playing the ad.
// Walnut cabinet, plastic bezel, curved glass with scanlines, two layers
// of animated static, brightness flicker, static bursts, and vertical-hold
// roll bars that sweep down the picture now and then. The picture itself
// never moves. Knobs, grille, and a power light on the side. The picture says what's next in plain words; a ticket-shaped
// button copies the email, the other opens LinkedIn.

import { useState } from "react";
import "./next.css";
import { copyEmail, EMAIL, HEADLINE, ITEMS, LINKEDIN, SUBHEAD } from "./copy";

// The picture. Rendered twice inside the screen: the real one, and an
// inert copy stacked directly below it, so a vertical roll can scroll the
// real one out the bottom while the copy comes in from the top and the
// wrap is seamless.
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
        <span>NOW BOARDING</span>
        <span>CH 12</span>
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
    <div className="crt-tv">
      <div className="crt-cabinet">
        <div className="crt-bezel">
          <div className="crt-screen">
            {/* The film strip is what rolls. */}
            <div className="crt-film">
              <Picture copied={copied} onEmail={onEmail} />
              <Picture copied={copied} onEmail={onEmail} ghost />
              <span className="crt-seam" aria-hidden />
            </div>
            {/* CRT layers, back to front: scanlines, two static generators,
                a roll bar, a blackout layer, glass glare, curved-edge
                vignette. */}
            <span className="crt-scan" aria-hidden />
            <span className="crt-noise a" aria-hidden />
            <span className="crt-noise b" aria-hidden />
            <span className="crt-roll b" aria-hidden />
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
        ADVERTISEMENT
      </span>
    </div>
  );
}
