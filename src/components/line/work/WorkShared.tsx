"use client";

// Pieces every work variant shares: the picture slot, the logo slot, and the
// freelance email button.

import { useState } from "react";
import type { WorkItem } from "@/lib/workShared";

/** Screenshot or photo, or the folder's labeled placeholder. */
export function WorkShot({ item, className }: { item: WorkItem; className?: string }) {
  const src = item.shot ?? item.placeholder;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`wk-shot${item.shot ? "" : " is-placeholder"}${className ? ` ${className}` : ""}`}
      src={src}
      alt={item.shot ? `${item.name}` : `${item.name}: image pending`}
      loading="lazy"
      decoding="async"
    />
  );
}

/** Square mark. Until a logo file exists, an empty dashed slot that says so. */
export function WorkLogo({ item, className }: { item: WorkItem; className?: string }) {
  if (item.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={`wk-logo${className ? ` ${className}` : ""}`}
        src={item.logo}
        alt={`${item.name} logo`}
        loading="lazy"
      />
    );
  }
  return (
    <span className={`wk-logo is-empty${className ? ` ${className}` : ""}`} aria-hidden>
      LOGO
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

/** Invisible point the metro line is drawn from (see MetroTrack). */
export function LineAnchor({ className }: { className?: string }) {
  return (
    <span className={`terminus line-anchor${className ? ` ${className}` : ""}`} aria-hidden>
      <span className="tn-icon" />
    </span>
  );
}
