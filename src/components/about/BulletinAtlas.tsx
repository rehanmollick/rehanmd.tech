"use client";

import { useEffect, useRef } from "react";
import { COUNTRIES_PATHS, US_STATES_PATHS } from "./atlasGeoData";
import "./BulletinAtlas.css";

/**
 * Rehan Atlas — double-plate spread map of an 8-stop life journey.
 *
 *  Plate I  · East Asia    (viewBox 720 110 200 118) — Dhaka, Tokyo
 *  Plate II · United States (viewBox 150 105 170 90) — Queens, Midland MI,
 *             Tampa, Great Bend KS, Dallas, Austin (terminus)
 *
 * Geography is pre-projected (equirectangular, 1000x500 world space). Pin
 * coordinates are real lat/long projected to that space. The route is six
 * hand-tuned quadratic Beziers chosen so the line never crosses itself.
 *
 * After mount, a small walker traverses each [data-arrow-path] and inserts
 * `>` chevrons along it (color inherited from the path's stroke). Labels
 * are HTML overlays positioned by percentage relative to each plate's SVG.
 */
export default function BulletinAtlas() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ns = "http://www.w3.org/2000/svg";
    const added: SVGPathElement[] = [];

    root.querySelectorAll<SVGPathElement>("path[data-arrow-path]").forEach((p) => {
      if (p.dataset.arrowed === "1") return;
      let total = 0;
      try { total = p.getTotalLength(); } catch { return; }
      if (!total || !isFinite(total)) return;

      const spacing = parseFloat(p.dataset.arrowSpacing || "12");
      const color =
        p.getAttribute("stroke") || getComputedStyle(p).stroke || "#9a1a1a";
      const endMargin = Math.min(3, spacing * 0.4);

      for (let d = spacing; d < total - endMargin; d += spacing) {
        const pt = p.getPointAtLength(d);
        const pt2 = p.getPointAtLength(Math.min(d + 0.5, total));
        const angle = (Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * 180) / Math.PI;

        const chev = document.createElementNS(ns, "path");
        chev.setAttribute("d", "M -1.6,-1.6 L 0,0 L -1.6,1.6");
        chev.setAttribute("fill", "none");
        chev.setAttribute("stroke", color);
        chev.setAttribute("stroke-width", "1.4");
        chev.setAttribute("stroke-linecap", "round");
        chev.setAttribute("stroke-linejoin", "round");
        chev.setAttribute("vector-effect", "non-scaling-stroke");
        chev.setAttribute(
          "transform",
          `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)}) rotate(${angle.toFixed(1)})`
        );
        chev.setAttribute("pointer-events", "none");
        p.parentNode?.insertBefore(chev, p.nextSibling);
        added.push(chev);
      }
      p.dataset.arrowed = "1";
    });

    return () => {
      // cleanup on unmount or strict-mode re-run
      added.forEach((el) => el.remove());
      root.querySelectorAll<SVGPathElement>("path[data-arrow-path]")
        .forEach((p) => { delete p.dataset.arrowed; });
    };
  }, []);

  return (
    <div ref={rootRef} className="atlas-root">
      <section className="atlas-paper">
        {/* ── Header ───────────────────────────────────────────── */}
        <div className="atlas-hd">
          <div className="atlas-l">
            <div className="atlas-eb">REHAN ATLAS</div>
            <h2>All the places I&apos;ve lived.</h2>
          </div>
          <div className="atlas-r">
            <div>≈ 13,500 MI</div>
            <div>3 COUNTRIES · 8 STOPS</div>
          </div>
        </div>

        {/* ── Plates ───────────────────────────────────────────── */}
        <div className="atlas-stage">
          <div className="atlas-gutter" aria-hidden />

          {/* ── PLATE I · Asia ─────────────────────────────────── */}
          <div className="atlas-plate atlas-left">
            <div className="atlas-plate-hd">
              <span className="atlas-pno">ASIA</span>
              <span className="atlas-pttl">01 · 02</span>
            </div>
            <div className="atlas-map-wrap">
              <svg
                className="atlas-map-svg"
                viewBox="720 110 200 118"
                preserveAspectRatio="xMidYMid meet"
                aria-hidden
              >
                <defs>
                  <pattern id="atlas-pat-asia" width={14} height={14} patternUnits="userSpaceOnUse">
                    <path d="M 14 0 L 0 0 0 14" fill="none" stroke="rgba(122,58,5,.1)" strokeWidth={0.3} />
                  </pattern>
                </defs>
                <rect x={720} y={110} width={200} height={118} fill="url(#atlas-pat-asia)" />
                <line className="atlas-grid atlas-dashed" x1={720} y1={184.7} x2={920} y2={184.7} />

                {/* country borders */}
                <g className="atlas-world-countries"
                   dangerouslySetInnerHTML={{ __html: COUNTRIES_PATHS }} />

                {/* country & sea labels */}
                <text x={790} y={148} className="atlas-country-label" fontSize={3.2} textAnchor="middle">CHINA</text>
                <text x={893} y={170} className="atlas-country-label" fontSize={2.8} textAnchor="middle">JAPAN</text>
                <text x={853} y={148} className="atlas-country-label" fontSize={2.4} textAnchor="middle">KOREA</text>
                <text x={725} y={208} className="atlas-country-label" fontSize={2.6} textAnchor="start">INDIA</text>
                <text x={785} y={222} className="atlas-sea-label" fontSize={2.4} textAnchor="middle">BAY OF BENGAL</text>
                <text x={852} y={170} className="atlas-sea-label" fontSize={2.4} textAnchor="middle">EAST CHINA SEA</text>
                <text x={820} y={118} className="atlas-water-label" fontSize={3} textAnchor="middle">{"E A S T   A S I A"}</text>
                <text x={916} y={183} className="atlas-water-label" fontSize={2.4} textAnchor="end">TROPIC OF CANCER</text>

                {/* route */}
                <path className="atlas-route-halo" d="M 751,184 Q 820,145 888,151 Q 904,144 920,145" />
                <path className="atlas-route" data-arrow-path data-arrow-spacing="11"
                      d="M 751,184 Q 820,145 888,151 Q 904,144 920,145" />

                {/* leaders */}
                <path className="atlas-leader" d="M 751,184 L 758,200" />
                <path className="atlas-leader" d="M 888,151 L 878,138" />

                {/* pins */}
                <circle className="atlas-pin-halo" cx={751} cy={184} r={3.2} />
                <circle className="atlas-pin" cx={751} cy={184} r={1.6} />
                <circle className="atlas-pin-halo" cx={888} cy={151} r={3.2} />
                <circle className="atlas-pin" cx={888} cy={151} r={1.6} />
              </svg>

              {/* labels — viewBox (720 110 200 118):
                  x% = (X-720)/200*100, y% = (Y-110)/118*100 */}
              <div className="atlas-lab" style={{ left: "18%",  top: "76.3%" }}>
                <span className="atlas-seq">01</span><span className="atlas-name">DHAKA</span><span className="atlas-state">BD</span>
              </div>
              <div className="atlas-lab" style={{ left: "79%",  top: "23.7%" }}>
                <span className="atlas-seq">02</span><span className="atlas-name">TOKYO</span><span className="atlas-state">JP</span>
              </div>
            </div>
          </div>

          {/* ── PLATE II · United States ──────────────────────── */}
          <div className="atlas-plate atlas-right">
            <div className="atlas-plate-hd">
              <span className="atlas-pno">UNITED STATES</span>
              <span className="atlas-pttl">03 · 08</span>
            </div>
            <div className="atlas-map-wrap">
              <svg
                className="atlas-map-svg"
                viewBox="150 105 170 90"
                preserveAspectRatio="xMidYMid meet"
                aria-hidden
              >
                <defs>
                  <pattern id="atlas-pat-usa" width={10} height={10} patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(122,58,5,.08)" strokeWidth={0.3} />
                  </pattern>
                </defs>
                <rect x={150} y={105} width={170} height={90} fill="url(#atlas-pat-usa)" />
                <line className="atlas-grid atlas-dashed" x1={150} y1={184} x2={320} y2={184} />

                <g className="atlas-world-countries"
                   dangerouslySetInnerHTML={{ __html: COUNTRIES_PATHS }} />
                <g className="atlas-us-states"
                   dangerouslySetInnerHTML={{ __html: US_STATES_PATHS }} />

                {/* water + lake labels */}
                <text x={240} y={111} className="atlas-water-label" fontSize={3} textAnchor="middle">{"C A N A D A"}</text>
                <text x={240} y={192} className="atlas-water-label" fontSize={3} textAnchor="middle">{"M E X I C O   ·   G U L F"}</text>
                <text x={256} y={118} className="atlas-lake-label" fontSize={2.4} textAnchor="middle">SUPERIOR</text>
                <text x={258} y={128} className="atlas-lake-label" fontSize={2.4} textAnchor="middle">MICHIGAN</text>
                <text x={271} y={125} className="atlas-lake-label" fontSize={2.4} textAnchor="middle">HURON</text>
                <text x={275} y={134} className="atlas-lake-label" fontSize={2.4} textAnchor="middle">ERIE</text>
                <text x={283} y={129} className="atlas-lake-label" fontSize={2.4} textAnchor="middle">ONTARIO</text>

                {/* USA route — split per leg so each gets its own arrow spacing */}
                {/* arrival (top → Queens) */}
                <path className="atlas-route-halo" d="M 200,105 Q 294.83,110 294.83,136.86" />
                <path className="atlas-route" data-arrow-path data-arrow-spacing="14"
                      d="M 200,105 Q 294.83,110 294.83,136.86" />
                {/* Queens → Midland */}
                <path className="atlas-route-halo" d="M 294.83,136.86 Q 281,127 265.97,128.83" />
                <path className="atlas-route" data-arrow-path data-arrow-spacing="7"
                      d="M 294.83,136.86 Q 281,127 265.97,128.83" />
                {/* Midland → Tampa */}
                <path className="atlas-route-halo" d="M 265.97,128.83 Q 281,150 270.94,172.36" />
                <path className="atlas-route" data-arrow-path data-arrow-spacing="11"
                      d="M 265.97,128.83 Q 281,150 270.94,172.36" />
                {/* Tampa → Great Bend */}
                <path className="atlas-route-halo" d="M 270.94,172.36 Q 248,155 225.67,143.44" />
                <path className="atlas-route" data-arrow-path data-arrow-spacing="11"
                      d="M 270.94,172.36 Q 248,155 225.67,143.44" />
                {/* Great Bend → Dallas */}
                <path className="atlas-route-halo" d="M 225.67,143.44 Q 225,152 231.11,159.06" />
                <path className="atlas-route" data-arrow-path data-arrow-spacing="5"
                      d="M 225.67,143.44 Q 225,152 231.11,159.06" />
                {/* Dallas → Austin (terminus, rust) */}
                <path className="atlas-route-halo atlas-terminus" d="M 231.11,159.06 Q 229,162.5 228.50,165.92" />
                <path className="atlas-route atlas-terminus" data-arrow-path data-arrow-spacing="4"
                      d="M 231.11,159.06 Q 229,162.5 228.50,165.92" />

                {/* leaders */}
                <path className="atlas-leader" d="M 294.83,136.86 L 306,141" />
                <path className="atlas-leader" d="M 265.97,128.83 L 262,123" />
                <path className="atlas-leader" d="M 270.94,172.36 L 281,177" />
                <path className="atlas-leader" d="M 225.67,143.44 L 224,140" />
                <path className="atlas-leader" d="M 231.11,159.06 L 216,159" />
                <path className="atlas-leader" d="M 228.50,165.92 L 228,171" />

                {/* pins */}
                <circle className="atlas-pin-halo" cx={294.83} cy={136.86} r={2.4} />
                <circle className="atlas-pin"      cx={294.83} cy={136.86} r={1.3} />
                <circle className="atlas-pin-halo" cx={265.97} cy={128.83} r={2.4} />
                <circle className="atlas-pin"      cx={265.97} cy={128.83} r={1.3} />
                <circle className="atlas-pin-halo" cx={270.94} cy={172.36} r={2.4} />
                <circle className="atlas-pin"      cx={270.94} cy={172.36} r={1.3} />
                <circle className="atlas-pin-halo" cx={225.67} cy={143.44} r={2.4} />
                <circle className="atlas-pin"      cx={225.67} cy={143.44} r={1.3} />
                <circle className="atlas-pin-halo" cx={231.11} cy={159.06} r={2.4} />
                <circle className="atlas-pin"      cx={231.11} cy={159.06} r={1.3} />
                <circle className="atlas-pin-halo atlas-terminus" cx={228.50} cy={165.92} r={3.8} />
                <circle className="atlas-pin atlas-terminus"      cx={228.50} cy={165.92} r={1.7} />
              </svg>

              {/* USA labels — viewBox (150 105 170 90):
                  x% = (X-150)/170*100, y% = (Y-105)/90*100 */}
              <div className="atlas-lab" style={{ left: "92.9%", top: "41.1%" }}>
                <span className="atlas-seq">03</span><span className="atlas-name">QUEENS</span><span className="atlas-state">NY</span>
              </div>
              <div className="atlas-lab" style={{ left: "64.7%", top: "17.8%" }}>
                <span className="atlas-seq">04</span><span className="atlas-name">MIDLAND</span><span className="atlas-state">MI</span>
              </div>
              <div className="atlas-lab" style={{ left: "78.2%", top: "80%" }}>
                <span className="atlas-seq">05</span><span className="atlas-name">TAMPA</span><span className="atlas-state">FL</span>
              </div>
              <div className="atlas-lab" style={{ left: "43.5%", top: "35.6%" }}>
                <span className="atlas-seq">06</span><span className="atlas-name">GT BEND</span><span className="atlas-state">KS</span>
              </div>
              <div className="atlas-lab" style={{ left: "37.6%", top: "60%" }}>
                <span className="atlas-seq">07</span><span className="atlas-name">DALLAS</span><span className="atlas-state">TX</span>
              </div>
              <div className="atlas-lab atlas-term" style={{ left: "45.9%", top: "75.6%" }}>
                <span className="atlas-seq">08</span><span className="atlas-name">AUSTIN</span><span className="atlas-state">TX</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Footer ───────────────────────────────────────────── */}
        <div className="atlas-ft">
          <span>8 STOPS · 3 COUNTRIES · ≈ 13,500 MI</span>
          <span>2007 · PRESENT</span>
        </div>
      </section>
    </div>
  );
}
