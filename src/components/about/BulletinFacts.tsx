"use client";

// Wins, as rubber-stamp impressions inked straight onto the bulletin paper
// instead of a text list (the list already lives on GitHub). Each item reads
// "HEADLINE · where", e.g. "1st place · Hack the Waveform": the part before
// the first " · " is stamped large, the rest small around it.

const INKS = ["#9a1a1a", "#bf5700", "#7a3a05", "#9a1a1a", "#bf5700"];
const TILTS = [-9, 6, -4, 8, -6];

export default function BulletinFacts({
  label,
  items,
}: {
  label: string;
  items: string[];
}) {
  return (
    <section
      className="ap-facts"
      aria-label={label || "Facts"}
      style={{
        gridColumn: "1 / -1",
        borderTop: "1px dashed rgba(80,50,20,.4)",
        paddingTop: 18,
      }}
    >
      {label && (
        <div
          className="font-mono"
          style={{
            fontSize: 11,
            letterSpacing: "0.3em",
            color: "var(--paper-eyebrow)",
            marginBottom: 14,
          }}
        >
          ■ {label}
        </div>
      )}
      <ul
        style={{
          margin: 0,
          padding: 0,
          listStyle: "none",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "18px 26px",
        }}
      >
        {items.map((item, i) => {
          const [head, ...rest] = item.split(" · ");
          const ink = INKS[i % INKS.length];
          return (
            <li
              key={item}
              className="ap-stamp font-mono"
              style={{
                width: 128,
                height: 128,
                borderRadius: "50%",
                border: `3px solid ${ink}`,
                boxShadow: `inset 0 0 0 4px rgba(0,0,0,0), inset 0 0 0 6px ${ink}`,
                color: ink,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
                padding: "0 16px",
                textAlign: "center",
                textTransform: "uppercase",
                transform: `rotate(${TILTS[i % TILTS.length]}deg)`,
                // Uneven ink, like a real impression.
                opacity: 0.88,
                maskImage:
                  "radial-gradient(circle at 30% 35%, #000 55%, rgba(0,0,0,.75) 75%, #000 100%)",
              }}
            >
              <span style={{ fontWeight: 700, fontSize: 11.5, letterSpacing: "0.08em", lineHeight: 1.2 }}>
                {head}
              </span>
              {rest.length > 0 && (
                <span style={{ fontSize: 8, letterSpacing: "0.1em", lineHeight: 1.35 }}>
                  {rest.join(" · ")}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
