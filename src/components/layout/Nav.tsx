"use client";

import { useState } from "react";
import Link from "next/link";

// Hrefs are absolute (`/#anchor`) so anchor jumps work from any route —
// e.g. clicking ABOUT from /blog navigates back to / and scrolls to #about.
// BLOG points at the homepage's #dispatches section rather than the /blog
// route — the route still exists for direct links and the dispatch reader's
// back-link, but the nav scrolls to where the wall already lives on /.
const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
  { href: "/#dispatches", label: "Blog" },
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="site-nav fixed top-0 left-0 right-0 z-50 px-6"
      style={{
        // Hugs the top edge, but Press Start 2P's ascenders overflow a
        // line-height-1 box, so a few px keep h/d/t from being clipped.
        paddingTop: 4,
        paddingBottom: 4,
        lineHeight: 1,
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo / Name */}
        <Link
          href="/"
          className="text-sm font-bold tracking-wider text-text-primary hover:text-accent-light transition-colors"
          style={{
            fontFamily: "var(--font-pixel), monospace",
            lineHeight: 1,
            display: "inline-block",
            paddingTop: 0,
            marginTop: 0,
          }}
        >
          rehan<span className="text-accent">md</span>.tech
        </Link>

        {/* Desktop links */}
        <ul
          className="hidden md:flex items-center gap-8"
          style={{ lineHeight: 1, marginTop: 0 }}
        >
          {navLinks.map((link) => (
            <li key={link.href} style={{ lineHeight: 1 }}>
              <Link
                href={link.href}
                className="text-xs tracking-widest uppercase text-text-secondary hover:text-accent-light transition-colors"
                style={{
                  fontFamily: "var(--font-pixel), monospace",
                  lineHeight: 1,
                  display: "inline-block",
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger — 44px box so it clears the touch-target minimum
            without the icon itself growing. */}
        {/* `display` has to stay in the class list, not the style object —
            an inline display would outrank md:hidden and leak the burger
            onto desktop. */}
        <button
          className="nav-burger flex items-center justify-end md:hidden transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          style={{
            width: 44,
            height: 44,
            color: "var(--text-secondary)",
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {mobileOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu — station-sign styling to match the rest of the site.
          (The old `glass-card` class was never defined, so this panel used to
          render as bare text floating over the scene.) */}
      {mobileOpen && (
        <div
          className="nav-mobile-menu md:hidden"
          style={{
            marginTop: 10,
            background: "linear-gradient(180deg, #0b0805, #050303)",
            border: "1px solid var(--accent-dim)",
            boxShadow: "0 14px 30px rgba(0,0,0,.6), inset 0 0 24px rgba(191,87,0,.06)",
            padding: 6,
          }}
        >
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li
                key={link.href}
                style={{ borderBottom: "1px dashed rgba(191,87,0,.28)" }}
              >
                <Link
                  href={link.href}
                  style={{
                    display: "block",
                    padding: "14px 12px",
                    fontFamily: "var(--font-pixel), monospace",
                    fontSize: 12,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--text-secondary)",
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
