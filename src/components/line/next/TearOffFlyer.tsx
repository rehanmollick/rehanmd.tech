"use client";

// Option 1: a paper flyer wheatpasted onto subway tile, tear-off tabs along
// the bottom. Click a tab to tear it: email tabs copy the address, the
// LinkedIn tab opens the profile. One tab is already gone so the affordance
// reads at a glance.

import { useState } from "react";
import "./next.css";
import { copyEmail, EMAIL, HEADLINE, ITEMS, LINKEDIN, SUBHEAD } from "./copy";

type Tab = { kind: "email" | "linkedin"; label: string };

const TABS: Tab[] = [
  { kind: "email", label: "email me" },
  { kind: "linkedin", label: "linkedin" },
  { kind: "email", label: "email me" },
  { kind: "linkedin", label: "linkedin" },
  { kind: "email", label: "email me" },
  { kind: "linkedin", label: "linkedin" },
  { kind: "email", label: "email me" },
];

// Tab index 2 starts torn off.
const PRE_TORN = 2;

export default function TearOffFlyer() {
  const [torn, setTorn] = useState<number[]>([PRE_TORN]);
  const [tearing, setTearing] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const tear = (i: number, tab: Tab) => {
    if (torn.includes(i) || tearing !== null) return;
    setTearing(i);
    if (tab.kind === "email") {
      copyEmail().then(() => {
        setToast("copied " + EMAIL);
        setTimeout(() => setToast(null), 2200);
      });
    } else {
      window.open(LINKEDIN, "_blank", "noopener,noreferrer");
    }
    setTimeout(() => {
      setTorn((t) => [...t, i]);
      setTearing(null);
    }, 650);
  };

  return (
    <div className="tile-wall">
      <div className="flyer">
        <span className="flyer-tape" aria-hidden />
        <div className="flyer-top font-mono">
          <span>PLEASE TAKE ONE</span>
          <span>POSTED · SEPT 2026</span>
        </div>
        <h3 className="flyer-headline font-pixel">{HEADLINE}</h3>
        <p className="flyer-sub">{SUBHEAD}</p>
        <ul className="flyer-list">
          {ITEMS.map((it) => (
            <li key={it.title}>
              <div className="flyer-item-head">
                <b>{it.title}</b>
                <span className={`flyer-chip ${it.status.replace(" ", "-").toLowerCase()} font-mono`}>
                  {it.status}
                </span>
              </div>
              <p>{it.body}</p>
            </li>
          ))}
        </ul>
        <div className="flyer-tear-hint font-mono">tear one off ↓</div>
        <div className="flyer-tabs" role="group" aria-label="Contact tabs">
          {TABS.map((tab, i) => {
            const gone = torn.includes(i);
            return (
              <button
                key={i}
                type="button"
                className={`flyer-tab font-mono${gone ? " gone" : ""}${
                  tearing === i ? " tearing" : ""
                }`}
                onClick={() => tear(i, tab)}
                disabled={gone}
                aria-label={tab.kind === "email" ? "Copy email address" : "Open LinkedIn"}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
        {toast && <div className="flyer-toast font-mono">{toast}</div>}
      </div>
    </div>
  );
}
