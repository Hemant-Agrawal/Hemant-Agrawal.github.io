"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Restarts an icon's own animation. The motion for each icon is in globals.css under "Icon motion". */
export function playIcon(icon: Element | null | undefined) {
  if (!icon) return;
  icon.classList.remove("play");
  icon.getBoundingClientRect(); // flush, so the animation starts again
  icon.classList.add("play");
}

const ICON = "svg.lucide:not(.lucide-arrow-right), svg.brand-icon";

/** Mounted once in the layout. Icons move when they come on screen and when their link or button is hovered or focused. */
export function IconMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const host = (e.target as Element).closest?.("a, button");
      if (host && !host.contains(e.relatedTarget as Node | null)) host.querySelectorAll(ICON).forEach(playIcon);
    };
    const focus = (e: FocusEvent) => {
      const el = e.target as Element;
      if (el.matches?.("a:focus-visible, button:focus-visible")) el.querySelectorAll(ICON).forEach(playIcon);
    };
    document.addEventListener("pointerover", over);
    document.addEventListener("focusin", focus);
    return () => { document.removeEventListener("pointerover", over); document.removeEventListener("focusin", focus); };
  }, []);

  useEffect(() => {
    const timers: number[] = [];
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        io.unobserve(e.target);
        timers.push(window.setTimeout(() => playIcon(e.target), 150 + i * 110));
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll("main svg.lucide:not(.lucide-arrow-right)").forEach((el) => io.observe(el));
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, [pathname]);

  return null;
}
