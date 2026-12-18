"use client";

// Last resort for anything that breaks in the browser: reload once by itself,
// then offer a button instead of Next's bare "Application error" screen.

import { useEffect } from "react";

const KEY = "reloaded-after-error";

export default function ErrorPage({ error }: { error: Error }) {
  useEffect(() => {
    console.error(error);
    try {
      const last = Number(sessionStorage.getItem(KEY) ?? 0);
      if (Date.now() - last < 60_000) return;
      sessionStorage.setItem(KEY, String(Date.now()));
      window.location.reload();
    } catch {
      // No session storage: leave it to the button.
    }
  }, [error]);

  return (
    <main className="error-page">
      <h1>Train delay</h1>
      <p>Something broke while loading this page.</p>
      <button type="button" onClick={() => window.location.reload()}>
        Reload
      </button>
    </main>
  );
}
