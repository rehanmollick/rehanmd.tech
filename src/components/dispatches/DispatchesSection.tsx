"use client";

// Dispatches section — paginated brick-wall corkboard with up to 9 cards per wall.
// Layout, organic-jitter algorithm, and pagination wiring extracted verbatim from
// the original prototype.

import { useMemo, useState } from "react";
import type { BlogPostMeta } from "@/lib/mdx";
import DispatchCard, { VARIANTS } from "./DispatchCard";

const PER_WALL = 9;
const NEW_DISPATCH_TILE = "__add__";
const WALL_HEIGHT_BY_ROWS: Record<number, number> = { 1: 480, 2: 640, 3: 760 };
// The next-issue slip is a small pinned card, not a full-size dispatch.
const TILE_W = 250;
const TILE_H = 180;

interface Props {
  posts: BlogPostMeta[];
}

export default function DispatchesSection({ posts }: Props) {
  // Append the "+ PIN A DISPATCH" placeholder tile after the real posts (admin affordance).
  type WallItem = BlogPostMeta | typeof NEW_DISPATCH_TILE;
  const items: WallItem[] = [...posts, NEW_DISPATCH_TILE];

  const walls: WallItem[][] = [];
  for (let i = 0; i < items.length; i += PER_WALL) {
    walls.push(items.slice(i, i + PER_WALL));
  }
  if (walls.length === 0) walls.push([]);

  const [currentWall, setCurrentWall] = useState(0);
  const total = walls.length;

  // With one wall, size it to the rows it actually uses so a short wall
  // doesn't read as an empty one. Paged walls keep the full 3-row height so
  // the track doesn't jump as you slide between them.
  const rows = total > 1 ? 3 : Math.max(1, Math.ceil(walls[0].length / 3));
  const wallHeight = WALL_HEIGHT_BY_ROWS[rows];

  const layouts = useMemo(
    () => walls.map((w) => organicLayout(w, rows)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [posts.length, rows],
  );

  return (
    <section
      id="dispatches"
      className="dispatches"
      style={{
        position: "relative",
        padding: "100px 0 60px",
        background: "var(--page-outer)",
        overflow: "hidden",
      }}
    >
      <header
        className="dispatches-header"
        style={{
          maxWidth: 1280,
          margin: "0 auto 20px",
          padding: "0 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h2
            className="font-pixel"
            style={{
              fontSize: 44,
              color: "var(--text-primary)",
              margin: 0,
              letterSpacing: "0.02em",
            }}
          >
            Dispatches
          </h2>
          <p
            className="font-mono"
            style={{
              fontSize: 12,
              color: "var(--text-muted)",
              margin: "6px 0 0",
              letterSpacing: "0.15em",
            }}
          >
            Field notes from the platform.
          </p>
        </div>

        {total > 1 && (
        <div
          className="dispatches-controls font-mono"
          style={{
            display: "flex",
            gap: 8,
            alignItems: "center",
            fontSize: 11,
            color: "var(--text-muted)",
          }}
        >
          <WallNavBtn
            label="Previous wall"
            disabled={currentWall === 0}
            onClick={() => setCurrentWall((c) => Math.max(0, c - 1))}
          >
            ◀
          </WallNavBtn>
          <span
            className="wall-indicator"
            style={{
              padding: "0 12px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            WALL {currentWall + 1} / {total}
          </span>
          <WallNavBtn
            label="Next wall"
            disabled={currentWall >= total - 1}
            onClick={() => setCurrentWall((c) => Math.min(total - 1, c + 1))}
          >
            ▶
          </WallNavBtn>
        </div>
        )}
      </header>

      <div
        className="wall-viewport"
        style={{
          position: "relative",
          height: wallHeight,
          overflow: "hidden",
          background:
            "linear-gradient(to right, transparent 0 48%, var(--brick-mortar) 48% 52%, transparent 52% 100%), repeating-linear-gradient(to bottom, var(--brick-a) 0, var(--brick-a) 44px, var(--brick-mortar) 44px, var(--brick-mortar) 48px, var(--brick-b) 48px, var(--brick-b) 92px, var(--brick-mortar) 92px, var(--brick-mortar) 96px)",
          backgroundSize: "160px 96px, auto",
        }}
      >
        {/* Spotlights from above + bottom darkening */}
        <span
          aria-hidden
          className="wall-shade"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 2,
            background:
              "radial-gradient(ellipse 420px 300px at 18% -5%, rgba(255,180,90,.28), transparent 70%), radial-gradient(ellipse 420px 300px at 50% -5%, rgba(255,180,90,.22), transparent 70%), radial-gradient(ellipse 420px 300px at 82% -5%, rgba(255,180,90,.28), transparent 70%), linear-gradient(to bottom, transparent 50%, rgba(0,0,0,.6) 100%)",
          }}
        />

        {/* Ceiling lights row (8 lamps) */}
        <div
          className="wall-lights"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 60,
            zIndex: 3,
            display: "flex",
            justifyContent: "space-around",
            alignItems: "flex-start",
            pointerEvents: "none",
          }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              style={{
                width: 16,
                height: 40,
                background: "linear-gradient(to bottom, #2a2520, #111)",
                position: "relative",
                borderBottom: "2px solid #000",
              }}
            >
              <span
                aria-hidden
                style={{
                  position: "absolute",
                  top: 0,
                  left: "50%",
                  width: 2,
                  height: 20,
                  background: "#111",
                  transform: "translateX(-50%)",
                }}
              />
              <span
                aria-hidden
                style={{
                  position: "absolute",
                  bottom: -4,
                  left: -6,
                  right: -6,
                  height: 8,
                  background:
                    "radial-gradient(ellipse, var(--lamp), transparent 70%)",
                  filter: "blur(2px)",
                  opacity: 0.9,
                }}
              />
            </span>
          ))}
        </div>

        {/* Wall track — animated horizontally to slide between walls */}
        <div
          className="wall-track"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            transform: `translateX(-${currentWall * 100}%)`,
            transition: "transform .6s cubic-bezier(.76,0,.24,1)",
          }}
        >
          {walls.map((wallItems, wi) => (
            <div
              key={wi}
              className="wall-panel"
              style={{
                flex: "0 0 100%",
                position: "relative",
                height: "100%",
                padding: "56px 80px 40px",
              }}
            >
              <div
                className="pinboard"
                style={{ position: "relative", width: "100%", height: "100%" }}
              >
                {wallItems.map((item, i) => {
                  const layout = layouts[wi][i];
                  if (item === NEW_DISPATCH_TILE) {
                    return <NextIssueSlip key="more" layout={layout} issue={posts.length + 1} />;
                  }
                  return (
                    <DispatchCard
                      key={item.slug}
                      post={item}
                      index={i}
                      layout={layout}
                    />
                  );
                })}
                {/* "Read this too!" only means something once there's more than
                    one dispatch to choose between. */}
                {wi === 0 && posts.length > 1 && layouts[0][0] && (
                  <ReadThisCallout anchor={layouts[0][0]} />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Decorative transit-map prop, bottom-right */}
        <WallMapDecoration />
      </div>
    </section>
  );
}

function WallNavBtn({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      style={{
        width: 36,
        height: 36,
        border: "1px solid #333",
        background: "#111",
        color: "var(--text-secondary)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 16,
        opacity: disabled ? 0.3 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      {children}
    </button>
  );
}

// End of the stream: a newsprint slip saying the next issue is at the
// printers, so a short wall reads as a paper between issues, not an empty slot.
function NextIssueSlip({ layout, issue }: { layout: Layout; issue: number }) {
  return (
    <div
      aria-label={`Issue ${issue} is at the printers`}
      role="note"
      className="dispatch coming-soon-tile"
      style={{
        position: "absolute",
        left: `${layout.x}%`,
        top: `${layout.y}%`,
        width: layout.w,
        height: layout.h,
        transform: `rotate(${layout.tilt}deg)`,
        zIndex: layout.z,
        // The same paper as the first post.
        background: VARIANTS[0].bg,
        color: "var(--news-text)",
        boxShadow: "0 10px 18px rgba(0,0,0,.5), inset 0 0 40px rgba(180,150,100,.2)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: 6,
        padding: "18px 16px",
        borderTop: "4px double var(--news-rule)",
        borderBottom: "4px double var(--news-rule)",
      }}
    >
      {/* push pin */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          top: -7,
          left: "50%",
          width: 16,
          height: 16,
          marginLeft: -8,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #e85a4a, #9a1a1a 70%)",
          boxShadow: "0 3px 4px rgba(0,0,0,.5)",
        }}
      />
      <span
        className="font-mono"
        style={{ fontSize: 9, letterSpacing: "0.26em", color: "var(--news-rule)" }}
      >
        THE PLATFORM GAZETTE
      </span>
      <span
        style={{
          fontFamily: "var(--serif)",
          fontWeight: 900,
          fontSize: 30,
          lineHeight: 1,
        }}
      >
        Issue Nº {String(issue).padStart(2, "0")}
      </span>
      <span
        className="font-mono"
        style={{
          marginTop: 4,
          padding: "4px 10px",
          fontSize: 10,
          letterSpacing: "0.24em",
          color: "#9a1a1a",
          border: "2px solid #9a1a1a",
          transform: "rotate(-4deg)",
        }}
      >
        AT THE PRINTERS
      </span>
    </div>
  );
}

// Sticky-note annotation pointing at the first dispatch card. Sits inside the
// first wall's pinboard only — slides out when the user navigates to wall 2+.
// Sticky-note annotation sitting at the lower-right of the first dispatch card.
// Arrow points up-and-left from the placard back to the card. Sits inside the
// first wall only.
function ReadThisCallout({ anchor }: { anchor: Layout }) {
  return (
    <div
      aria-hidden
      className="read-this-callout"
      style={{
        position: "absolute",
        // Lower-right of the first card, whatever its size and position.
        top: `calc(${anchor.y}% + ${Math.round(anchor.h * 0.86)}px)`,
        left: `calc(${anchor.x}% + ${Math.round(anchor.w * 0.72)}px)`,
        zIndex: 20,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 0,
        transform: "rotate(4deg)",
      }}
    >
      {/* Hand-drawn swooping arrow from the placard up to the dispatch card,
          with a loop-de-loop in the middle */}
      <svg
        width="90"
        height="90"
        viewBox="0 0 90 90"
        style={{ filter: "drop-shadow(2px 3px 0 rgba(0,0,0,.45))", marginLeft: 6 }}
      >
        <path
          d="M 78 82 Q 70 60 52 48 A 7 7 0 1 1 51 47 Q 32 28 12 10"
          stroke="#bf5700"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 12 10 L 24 12 M 12 10 L 14 22"
          stroke="#bf5700"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      <div
        className="font-mono"
        style={{
          padding: "7px 14px 8px",
          background: "#bf5700",
          color: "#fff5e0",
          fontSize: 12,
          fontWeight: "bold",
          letterSpacing: "0.26em",
          textTransform: "uppercase",
          border: "2px solid #1a0f05",
          boxShadow:
            "3px 3px 0 #1a0f05, 0 8px 18px rgba(0,0,0,.45)",
          textShadow: "1px 1px 0 rgba(0,0,0,.4)",
          whiteSpace: "nowrap",
          transform: "rotate(-8deg)",
          transformOrigin: "left center",
        }}
      >
        Read this too!
      </div>
    </div>
  );
}

function WallMapDecoration() {
  return (
    <div
      aria-hidden
      className="wall-map-deco"
      style={{
        position: "absolute",
        right: 40,
        bottom: 40,
        width: 200,
        height: 140,
        background: "linear-gradient(180deg,#2a2520,#1a1510)",
        border: "4px solid #0a0806",
        boxShadow: "0 6px 12px rgba(0,0,0,.6)",
        opacity: 0.8,
        zIndex: 4,
        padding: 8,
      }}
    >
      <div
        className="font-pixel"
        style={{
          fontSize: 10,
          color: "var(--accent-light)",
          letterSpacing: "0.2em",
          marginBottom: 4,
        }}
      >
        &gt; TRANSIT MAP
      </div>
      <svg viewBox="0 0 184 100" width="100%" height="100">
        <line x1="10" y1="50" x2="60" y2="50" stroke="var(--accent)" strokeWidth="3" fill="none" />
        <line x1="60" y1="50" x2="90" y2="20" stroke="var(--accent)" strokeWidth="3" fill="none" />
        <line x1="90" y1="20" x2="140" y2="20" stroke="var(--accent)" strokeWidth="3" fill="none" />
        <line x1="140" y1="20" x2="170" y2="50" stroke="var(--accent)" strokeWidth="3" fill="none" />
        <line x1="90" y1="20" x2="90" y2="80" stroke="var(--accent)" strokeWidth="3" fill="none" />
        {[
          [10, 50],
          [60, 50],
          [90, 20],
          [140, 20],
          [170, 50],
          [90, 80],
        ].map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="4"
            fill="#0a0806"
            stroke="var(--accent)"
            strokeWidth="2"
          />
        ))}
      </svg>
    </div>
  );
}

interface Layout {
  x: number;
  y: number;
  w: number;
  h: number;
  tilt: number;
  z: number;
}

// organicLayout: from the original prototype, plus two tweaks for short
// walls. A wall with a single row centres its cards instead of leaving the
// right two-thirds empty, and the coming-soon tile is sized as a small
// pinned card sitting level with the middle of the row.
// Deterministic seed via Math.sin(i * 73.13) gives reproducible jitter per index.
function organicLayout(items: unknown[], rows: number): Layout[] {
  const n = items.length;
  const cells: { r: number; c: number }[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) cells.push({ r, c });
  }
  const positions: Layout[] = [];
  const seed = (i: number) => (Math.sin(i * 73.13) + 1) / 2;
  const centred = rows === 1 && n < 3;
  const rowPct = 96 / rows;
  for (let i = 0; i < n; i++) {
    const cell = cells[i % 9];
    const isTile = items[i] === NEW_DISPATCH_TILE;
    const startX = centred ? 50 - (n * 30) / 2 + 2 : 6;
    const baseX = startX + cell.c * 30;
    const baseY = 4 + cell.r * rowPct;
    const jx = (seed(i * 2) - 0.5) * 6;
    const jy = (seed(i * 2 + 1) - 0.5) * 5;
    const w = isTile ? TILE_W : 320 + Math.round(seed(i * 3) * 60);
    const h = isTile ? TILE_H : 250 + Math.round(seed(i * 4) * 55);
    // Force every card to have a visible, distinct tilt: minimum 3° magnitude,
    // sign alternates by index so adjacent cards lean opposite ways.
    const raw = seed(i * 5 + 1) - 0.5;
    const sign = i % 2 === 0 ? 1 : -1;
    const tilt = sign * (3 + Math.abs(raw) * 12);
    // The tile sits a little lower so it lines up with the middle of the card
    // beside it rather than its top edge.
    const y = baseY + jy + (isTile ? 12 : 0);
    positions.push({ x: baseX + jx, y, w, h, tilt, z: i + 1 });
  }
  return positions;
}
