"use client";

// Pieces every work variant shares: the front-page picture, the logo, the
// freelance email button and the anchor the metro line is drawn from.

import { useState } from "react";
import type { WorkItem } from "@/lib/workShared";

/** The site's front page. Without a shot: the name and domain, typeset. */
export function WorkShot({
  item,
  className,
}: {
  item: WorkItem;
  className?: string;
}) {
  const cls = `wk-shot${className ? ` ${className}` : ""}`;
  if (!item.shot) {
    return (
      <span className={`${cls} is-typeset`} aria-hidden>
        <span className="wk-shot-name">{item.name}</span>
        {item.hrefLabel && !item.open && (
          <span className="wk-shot-domain">{item.hrefLabel}</span>
        )}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={cls}
      src={item.shot}
      alt={`${item.name} front page`}
      loading="lazy"
      decoding="async"
    />
  );
}

/** Square mark. Without a logo file: a monogram, so a new folder still renders. */
export function WorkLogo({
  item,
  className,
}: {
  item: WorkItem;
  className?: string;
}) {
  const cls = `wk-logo${className ? ` ${className}` : ""}`;
  if (item.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={cls}
        src={item.logo}
        alt={`${item.name} logo`}
        loading="lazy"
      />
    );
  }
  const initials = item.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className={`${cls} is-monogram`} aria-hidden>
      {initials}
    </span>
  );
}

/** Copies the address; the mailto link beside it is the no-JS way in. */
export function useCopyEmail(email: string) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard
      .writeText(email)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => undefined);
  };
  return { copied, copy };
}

/** Link props for an item: new tab for sites, same tab for mailto. */
export function linkProps(item: WorkItem) {
  if (!item.href) return {};
  return item.href.startsWith("mailto:")
    ? { href: item.href }
    : { href: item.href, target: "_blank", rel: "noopener noreferrer" };
}

/** Invisible point the metro line is drawn from (see MetroTrack). */
export function LineAnchor({ className }: { className?: string }) {
  return (
    <span
      className={`terminus line-anchor${className ? ` ${className}` : ""}`}
      aria-hidden
    >
      <span className="tn-icon" />
    </span>
  );
}
