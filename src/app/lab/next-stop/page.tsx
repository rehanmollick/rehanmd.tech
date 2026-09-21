// Temporary preview page: the three candidate treatments for the top of
// the Line, stacked with labels, on the Line's dark background. Not linked
// from anywhere. Delete once one is picked and wired into MetroTrack.

import TearOffFlyer from "@/components/line/next/TearOffFlyer";
import LightboxAd from "@/components/line/next/LightboxAd";
import StatusBoard from "@/components/line/next/StatusBoard";

export const metadata = { title: "next stop · options", robots: { index: false } };

const OPTIONS = [
  { n: 1, name: "TEAR-OFF FLYER", note: "Click a tab to tear it off.", el: <TearOffFlyer /> },
  { n: 2, name: "BACKLIT AD PANEL", note: "Ticket buttons copy email / open LinkedIn.", el: <LightboxAd /> },
  { n: 3, name: "STATUS BOARD", note: "Same style as the arrivals board.", el: <StatusBoard /> },
];

export default function NextStopOptions() {
  return (
    <main
      style={{
        background: "var(--page-outer)",
        minHeight: "100vh",
        padding: "60px 16px 120px",
        color: "var(--text-primary)",
      }}
    >
      {OPTIONS.map((o) => (
        <section key={o.n} style={{ maxWidth: 900, margin: "0 auto 110px" }}>
          <div
            className="font-mono"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              maxWidth: 820,
              margin: "0 auto 22px",
              fontSize: 11,
              letterSpacing: "0.2em",
              color: "var(--accent-light)",
              borderBottom: "1px solid var(--accent-dim)",
              paddingBottom: 8,
            }}
          >
            <span>OPTION {o.n} · {o.name}</span>
            <span style={{ color: "var(--text-muted)", letterSpacing: "0.1em" }}>{o.note}</span>
          </div>
          {o.el}
          <Stub />
        </section>
      ))}
    </main>
  );
}

// A short piece of the orange line under each option so it reads in context.
function Stub() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 28 }}>
      <span
        aria-hidden
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "5px solid var(--accent)",
          background: "var(--page-outer)",
          boxShadow: "0 0 20px rgba(191,87,0,.4)",
          position: "relative",
        }}
      >
        <span
          style={{
            position: "absolute",
            inset: 8,
            borderRadius: "50%",
            background: "var(--accent)",
            animation: "stationPulse 2s infinite",
          }}
        />
      </span>
      <span
        className="font-pixel"
        style={{ color: "var(--accent-light)", fontSize: 14, letterSpacing: "0.15em", marginTop: 10, fontFamily: "var(--font-pixel), monospace" }}
      >
        NEXT STOP: A STARTUP
      </span>
      <span
        aria-hidden
        style={{
          width: 8,
          height: 90,
          marginTop: 12,
          background: "var(--accent)",
          borderRadius: 4,
          boxShadow: "0 0 12px rgba(191,87,0,.5)",
        }}
      />
    </div>
  );
}
