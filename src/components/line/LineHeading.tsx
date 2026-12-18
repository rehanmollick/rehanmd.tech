"use client";

// The Line's heading: an overhead station sign with a strip map on it, the
// kind that runs above the doors inside a train. It says what is coming (the
// work board first, then the projects) and doubles as a way to jump to one.
// Wide screens read it as a single line with angled names; phones fold the
// same line back and forth, four stops to a row.

import type { Project } from "@/lib/projects";
import "./guide.css";

const PER_ROW = 4;

/** The folded line for phones: a 400-wide box, 100 per row. */
function foldedPath(n: number) {
  const rows = Math.ceil(n / PER_ROW);
  // Stop centres: four columns inside an 18-unit margin, where the bends go.
  const x = (k: number) => 18 + 45.5 * (2 * k + 1);
  let d = `M ${x(0)} 20`;
  for (let r = 0; r < rows; r++) {
    const y = r * 100 + 20;
    const last = (r === rows - 1 ? n - r * PER_ROW : PER_ROW) - 1;
    const leftToRight = r % 2 === 0;
    const end = leftToRight ? x(last) : x(PER_ROW - 1 - last);
    d += ` L ${end} ${y}`;
    if (r < rows - 1) {
      const out = leftToRight ? 414 : -14;
      d += ` C ${out} ${y}, ${out} ${y + 100}, ${end} ${y + 100}`;
    }
  }
  return { d, h: rows * 100 };
}

export default function LineHeading({ projects }: { projects: Project[] }) {
  const n = projects.length + 1;
  const folded = foldedPath(n);
  const cell = (i: number) => {
    const row = Math.floor(i / PER_ROW);
    const k = i % PER_ROW;
    return {
      ["--fold-row" as string]: row + 1,
      ["--fold-col" as string]: (row % 2 === 0 ? k : PER_ROW - 1 - k) + 1,
    };
  };

  return (
    <div className="guide">
      <span className="guide-rod l" aria-hidden />
      <span className="guide-rod r" aria-hidden />
      <div className="guide-sign">
        <div className="guide-top">
          <span className="guide-bullet" aria-hidden>
            R
          </span>
          <h2>The Line</h2>
          <p>
            First stop is where I work, now and before. Every stop after that is
            something I built.
          </p>
        </div>

        <nav
          className="guide-map"
          aria-label="Stops on the Line"
          style={{ ["--n" as string]: n }}
        >
          <span className="guide-track" aria-hidden />
          <svg
            className="guide-fold"
            viewBox={`0 0 400 ${folded.h}`}
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d={folded.d} vectorEffect="non-scaling-stroke" />
          </svg>
          <ol>
            <li className="is-here" style={cell(0)}>
              <a href="#work">
                <span className="guide-dot" aria-hidden />
                <span className="guide-name">Work</span>
              </a>
            </li>
            {projects.map((p, i) => (
              <li key={p.id} style={cell(i + 1)}>
                <a href={`#stop-${p.id}`}>
                  <span className="guide-dot" aria-hidden />
                  <span className="guide-name">{p.title}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="guide-key" aria-hidden>
            <span className="guide-here">You are here</span>
            <span className="guide-span">
              <span>{projects.length} projects</span>
            </span>
          </div>
        </nav>
      </div>
    </div>
  );
}

/** Small sign hung under the work board, pointing on to the projects. */
export function ProjectsSign({ first }: { first?: Project }) {
  return (
    <a className="guide-next" href={first ? `#stop-${first.id}` : "#stations"}>
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M12 3v17M5 13l7 7 7-7" />
      </svg>
      <span>
        <strong>Projects</strong>
        {first && <small>Next stop: {first.title}</small>}
      </span>
    </a>
  );
}
