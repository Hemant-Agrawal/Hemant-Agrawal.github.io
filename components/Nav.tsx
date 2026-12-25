"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/lib/content";
import { withBase } from "@/lib/withBase";

/** Tabs lead to home page sections. `page` keeps the tab lit on that section's full page. */
const TABS = [
  { id: "fde", label: "FDE" },
  { id: "work", label: "Work", page: "/projects" },
  { id: "expertise", label: "Expertise" },
  { id: "agent-lab", label: "Agent lab", page: "/ai-lab" },
  { id: "homelab", label: "Homelab", page: "/homelab" },
  { id: "journey", label: "Experience", page: "/experience" },
  { id: "contact", label: "Contact", page: "/contact" },
];

export function Nav() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [section, setSection] = useState("");

  useEffect(() => {
    dialog.current?.close();
    if (pathname !== "/") return;
    // A section is current while it crosses a line a third of the way down the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setSection((s) => (e.isIntersecting ? e.target.id : s === e.target.id ? "" : s))),
      { rootMargin: "-33% 0px -66% 0px" },
    );
    TABS.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el); });
    return () => { io.disconnect(); setSection(""); };
  }, [pathname]);

  const current = (t: (typeof TABS)[number]) =>
    pathname === "/" ? (section === t.id ? "location" : undefined) : t.page && pathname.startsWith(t.page) ? "true" : undefined;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/75 backdrop-blur-xl">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-lg focus:bg-text focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="font-display text-[1.05rem] font-semibold tracking-tight">Hemant Agrawal</Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {TABS.map((t) => (
            <Link key={t.id} href={`/#${t.id}`} aria-current={current(t)} className="rounded-full px-3 py-2 text-[0.94rem] font-medium text-muted transition-colors hover:text-text aria-[current]:bg-white/[0.07] aria-[current]:text-text">
              {t.label}
            </Link>
          ))}
          <a href={withBase(PROFILE.resume)} target="_blank" rel="noopener noreferrer" className="ml-3 rounded-full border border-line px-4 py-2 text-[0.94rem] font-semibold transition-colors hover:border-cyan">Resume</a>
        </nav>
        <button type="button" aria-label="Open menu" onClick={() => dialog.current?.showModal()} className="-mr-2 grid size-11 place-items-center lg:hidden">
          <Menu className="size-6" />
        </button>
      </div>

      <dialog ref={dialog} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-ink text-text backdrop:bg-ink">
        <div className="wrap flex h-16 items-center justify-end">
          <button type="button" aria-label="Close menu" onClick={() => dialog.current?.close()} className="-mr-2 grid size-11 place-items-center"><X className="size-6" /></button>
        </div>
        <nav aria-label="Mobile" className="wrap mt-4 flex flex-col">
          {TABS.map((t) => (
            <Link key={t.id} href={`/#${t.id}`} onClick={() => dialog.current?.close()} className="border-b border-line py-3.5 font-display text-[1.7rem] font-semibold tracking-tight">{t.label}</Link>
          ))}
          <a href={withBase(PROFILE.resume)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 self-start">View resume</a>
        </nav>
      </dialog>
    </header>
  );
}
