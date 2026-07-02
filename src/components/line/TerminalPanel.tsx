// Terminal mock shown in the media slot for projects that have no screenshots
// (CLI/pipeline tools like HackRadar). Same 16:9 footprint as PlaqueMedia so
// the plaque rhythm stays consistent down the line.

import type { ProjectTerminal } from "@/lib/projects";

export default function TerminalPanel({ terminal }: { terminal: ProjectTerminal }) {
  return (
    <div
      className="terminal-panel font-mono"
      style={{
        marginTop: 14,
        aspectRatio: "16 / 9",
        background: "#0a0503",
        border: "1px solid #3a2010",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <div
        className="terminal-bar"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "7px 10px",
          background: "#140b04",
          borderBottom: "1px solid #3a2010",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            aria-hidden
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#3a2010",
              border: "1px solid #4a2c14",
            }}
          />
        ))}
        {terminal.title && (
          <span
            style={{
              marginLeft: 8,
              fontSize: 10,
              color: "var(--text-muted)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            {terminal.title}
          </span>
        )}
      </div>

      <div
        className="terminal-body"
        style={{
          flex: 1,
          padding: "12px 14px",
          fontSize: 12,
          lineHeight: 1.8,
          overflow: "hidden",
        }}
      >
        {terminal.lines.map((line, i) => {
          const isCmd = line.startsWith("$");
          const isLast = i === terminal.lines.length - 1;
          return (
            <div
              key={i}
              style={{
                color: isCmd ? "var(--accent-light)" : "var(--text-secondary)",
                textShadow: isCmd ? "0 0 6px rgba(255,140,50,.35)" : undefined,
                whiteSpace: "pre-wrap",
              }}
            >
              {line}
              {isLast && (
                <span
                  aria-hidden
                  style={{
                    display: "inline-block",
                    width: 7,
                    height: 13,
                    marginLeft: 4,
                    verticalAlign: "text-bottom",
                    background: "var(--accent-light)",
                    animation: "blinkcur 1.1s steps(1) infinite",
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
