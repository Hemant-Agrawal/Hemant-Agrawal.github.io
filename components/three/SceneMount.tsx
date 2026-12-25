"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useInView, useMedia, useReducedMotion } from "@/lib/hooks";

export type SceneProps = { active: boolean; still: boolean; compact: boolean; onReady: () => void };

const SCENES = {
  hero: dynamic(() => import("./HeroCore"), { ssr: false }),
  contact: dynamic(() => import("./ContactObject"), { ssr: false }),
};

function hasWebGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/**
 * Loads a 3D scene after the page is idle and near view, pauses it off screen,
 * and leaves a plain gradient in place when WebGL is unavailable.
 */
export function SceneMount({ scene, className = "" }: { scene: keyof typeof SCENES; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, "300px");
  const active = useInView(ref);
  const still = useReducedMotion();
  const compact = useMedia("(max-width: 1023px)");
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!near || mounted || !hasWebGL()) return;
    const start = () => setMounted(true);
    // On phones the scene is below the text, so it can wait for the first touch or scroll.
    if (compact) {
      const events = ["pointerdown", "touchstart", "scroll", "keydown"] as const;
      events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
      return () => events.forEach((e) => window.removeEventListener(e, start));
    }
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 200);
    return () => clearTimeout(id);
  }, [near, mounted, compact]);

  const Scene = SCENES[scene];
  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"} ${scene === "hero" ? "lg:left-[45%]" : ""}`}
        style={{ background: "radial-gradient(circle at 50% 50%, color-mix(in srgb,var(--color-sapphire) 35%,transparent), color-mix(in srgb,var(--color-warm) 12%,transparent) 35%, transparent 62%)" }}
      />
      {mounted && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Scene active={active} still={still} compact={compact} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
