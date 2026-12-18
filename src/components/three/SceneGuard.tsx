"use client";

// Keeps the 3D train from ever taking the page down. Browsers drop WebGL
// contexts (laptop asleep, too many GPU tabs, GPU turned off), and when that
// lands while the scene is starting, the effects library throws. The error
// stops here: the hero shows a still of the train, then the scene gets a few
// more tries, the last ones when the tab is next looked at.

import { Component, useEffect, useState, type ReactNode } from "react";
import { LoadingScreen } from "./SceneLoader";

const MAX_TRIES = 4;

function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl || gl.isContextLost()) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class Catch extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("3D scene stopped, showing the still instead.", error);
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function SceneGuard({ children, onPoster }: { children: ReactNode; onPoster: () => void }) {
  const [tries, setTries] = useState(0);
  const [state, setState] = useState<"checking" | "on" | "still">("checking");

  useEffect(() => {
    setState(hasWebGL() ? "on" : "still");
  }, [tries]);

  useEffect(() => {
    if (state !== "still" || tries >= MAX_TRIES) return;
    const again = () => setTries((t) => t + 1);
    const onVisible = () => {
      if (document.visibilityState === "visible") again();
    };
    // First retry by itself, after that only when the tab is come back to.
    const timer = tries === 0 ? window.setTimeout(again, 1500) : undefined;
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [state, tries]);

  if (state === "checking") return <LoadingScreen />;
  if (state === "on") {
    return (
      <Catch key={tries} onError={() => setState("still")}>
        {children}
      </Catch>
    );
  }
  return (
    <button type="button" className="hero-still" onClick={onPoster} aria-label="Md Rehan Mollick, Software Engineer. Open contact info">
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet="/hero/still-phone.webp" />
        <img src="/hero/still-wide.webp" alt="" />
      </picture>
    </button>
  );
}
