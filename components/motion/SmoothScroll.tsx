"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMedia, useReducedMotion } from "@/lib/hooks";

let instance: Lenis | null = null;
/** The running scroller, or null when native scrolling is in use. */
export const getLenis = () => instance;

/** Smooth wheel scrolling for mouse users. Touch and reduced motion keep native scrolling. */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  const fine = useMedia("(hover: hover) and (pointer: fine)");

  useEffect(() => {
    if (reduced || !fine) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.12, stopInertiaOnNavigate: true });
    instance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      instance = null;
    };
  }, [reduced, fine]);

  return null;
}
