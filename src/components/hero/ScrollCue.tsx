// Bottom-center SCROLL cue. Copy, style, and 'blink' keyframe verbatim from
// the original prototype.

export default function ScrollCue() {
  return (
    <div
      aria-hidden="true"
      className="absolute left-1/2 -translate-x-1/2 font-pixel pointer-events-none z-[2]"
      style={{
        bottom: "40px",
        fontSize: "18px",
        color: "var(--text-muted)",
        letterSpacing: "0.3em",
        animation: "blink 2s infinite",
      }}
    >
      SCROLL
    </div>
  );
}
