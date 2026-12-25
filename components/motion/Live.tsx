"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "@/lib/hooks";

/** Runs the CSS data-flow animations inside it only while it is on screen. */
export function Live({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref);
  return <div ref={ref} className={`${className} ${live ? "is-live" : ""}`}>{children}</div>;
}
