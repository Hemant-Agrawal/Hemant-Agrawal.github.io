"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { getLenis } from "@/components/motion/SmoothScroll";
import { TABS } from "@/lib/tabs";
import { withBase } from "@/lib/withBase";

const BASE = withBase("/").replace(/\/$/, "");
const clean = (p: string) => (p.startsWith(BASE) ? p.slice(BASE.length) : p).replace(/\/$/, "") || "/";

function jump(el: Element) {
  const lenis = getLenis();
  // Page height may have just changed, and Lenis measures it on a delay.
  lenis?.resize();
  if (lenis) lenis.scrollTo(el as HTMLElement, { immediate: true, force: true });
  else el.scrollIntoView({ behavior: "instant" });
}

function glide(el: Element, reduced: boolean) {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el as HTMLElement);
  else el.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
}

/** Continue keyboard navigation from the place the visitor just jumped to. */
function moveFocus(el: HTMLElement) {
  if (!el.matches("a, button, input, textarea, [tabindex]")) el.tabIndex = -1;
  el.focus({ preventScroll: true });
}

/**
 * Wipes between sections and pages with the View Transitions API.
 * Browsers without it scroll smoothly; reduced motion jumps straight there.
 */
export function SectionTransitions() {
  const router = useRouter();
  const pathname = usePathname();
  const arrived = useRef<(() => void) | null>(null);

  useEffect(() => { arrived.current?.(); arrived.current = null; }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin) return;
      // Files such as the resume are not routes.
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const animate = !reduced && "startViewTransition" in document;
      const samePage = clean(url.pathname) === clean(location.pathname);
      const id = decodeURIComponent(url.hash.slice(1));
      const root = document.documentElement;

      if (samePage) {
        const el = document.getElementById(id || "main");
        if (!el) return;
        e.preventDefault();
        if (url.hash !== location.hash) history.pushState(null, "", url.hash || url.pathname);
        if (!animate || !TABS.some((t) => t.id === id)) {
          moveFocus(el);
          // Lenis stops any running scroll on link clicks, so start after this one.
          requestAnimationFrame(() => glide(el, reduced));
          return;
        }
        // Already there: a wipe onto the same view would only flicker.
        if (Math.abs(el.getBoundingClientRect().top) < 120) { requestAnimationFrame(() => glide(el, reduced)); return; }
        root.dataset.nav = el.getBoundingClientRect().top > 0 ? "down" : "up";
        const t = document.startViewTransition(() => { jump(el); moveFocus(el); });
        t.finished.catch(() => {});
        t.ready.catch(() => {});
        return;
      }

      if (!animate) return;
      e.preventDefault();
      root.dataset.nav = "page";
      const t = document.startViewTransition(async () => {
        await new Promise<void>((resolve) => {
          arrived.current = resolve;
          // A slow network must not freeze the page.
          setTimeout(resolve, 1500);
          router.push(clean(url.pathname) + url.hash);
        });
        const el = document.getElementById(id);
        if (el) { jump(el); moveFocus(el); }
      });
      // Scroll-driven sections set themselves up on arrival and can reset the position once.
      t.updateCallbackDone.then(() => requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el && Math.abs(el.getBoundingClientRect().top) > 100) jump(el);
      })).catch(() => {});
      t.finished.catch(() => {});
      t.ready.catch(() => {});
    };
    // Capture on window runs before Next's own link handler, which then sees the event as handled.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
