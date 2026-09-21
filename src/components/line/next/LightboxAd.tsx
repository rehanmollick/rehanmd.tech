"use client";

// An old CRT television mounted at the top of the Line, playing the ad.
// Walnut cabinet, plastic bezel, curved glass with scanlines, animated
// static, a rolling band, brightness flicker, and an occasional static
// burst that jitters the picture. Knobs, grille, and a power light on the
// side. The picture says what's next in plain words; a ticket-shaped
// button copies the email, the other opens LinkedIn.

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
    <div className="crt-tv">
      <div className="crt-cabinet">
        <div className="crt-bezel">
          <div className="crt-screen">
            <div className="lb-poster crt-picture">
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
            {/* CRT layers, back to front: scanlines, static, rolling band,
                glass glare, curved-edge vignette. */}
            <span className="crt-scan" aria-hidden />
            <span className="crt-noise" aria-hidden />
            <span className="crt-band" aria-hidden />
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
