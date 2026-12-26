"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Briefcase, FileText, LayoutGrid, Mail, Menu, Route, Send, Sparkles, X, type LucideIcon } from "lucide-react";
import { PROFILE } from "@/lib/content";
import { TABS } from "@/lib/tabs";
import { withBase } from "@/lib/withBase";
import { ContactButton } from "@/components/contact/ContactDialog";
import { ThemeButton, ThemeChoices } from "@/components/ThemeToggle";
import { playIcon } from "@/components/motion/IconMotion";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";

const ICONS: Record<string, LucideIcon> = { work: LayoutGrid, services: Sparkles, fde: Route, journey: Briefcase, contact: Send };

const LINKS = [
  { label: "Resume", href: withBase(PROFILE.resume), icon: FileText },
  { label: "Email", href: `mailto:${PROFILE.email}`, icon: Mail },
  { label: "GitHub", href: PROFILE.github, icon: GitHubIcon },
  { label: "LinkedIn", href: PROFILE.linkedin, icon: LinkedInIcon },
];

export function Nav() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [section, setSection] = useState("home");

  useEffect(() => {
    dialog.current?.close();
    if (pathname !== "/") return;
    // A section is current once it crosses a line a third of the way down the screen, until the next one does.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setSection(e.target.id); }),
      { rootMargin: "-33% 0px -66% 0px" },
    );
    TABS.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);

  const active = pathname === "/" ? TABS.findIndex((t) => t.id === section) : TABS.findIndex((t) => t.pages?.some((p) => pathname.startsWith(p)));
  const current = (i: number) => (i !== active ? undefined : pathname === "/" ? "location" : "true");

  const rail = useRef<HTMLUListElement>(null);
  useEffect(() => { playIcon(rail.current?.querySelector("[aria-current] svg")); }, [active]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-text focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>

      <nav aria-label="Main" className="rail glass hidden lg:flex">
        <ul ref={rail} className="relative">
          <li aria-hidden="true" className="rail-glow" style={{ transform: `translateY(${Math.max(active, 0) * 2.75}rem)`, opacity: active < 0 ? 0 : 1 }}><span key={active} /></li>
          {TABS.map((t, i) => {
            const Icon = ICONS[t.id];
            return (
              <li key={t.id} style={{ "--i": i } as React.CSSProperties}>
                <Link href={`/#${t.id}`} aria-label={t.id === "home" ? "HA, Home" : t.label} aria-current={current(i)} className="rail-item">
                  {Icon ? <Icon aria-hidden="true" strokeWidth={1.7} className="size-5" /> : <span aria-hidden="true" className="font-display text-[0.95rem] font-semibold">HA</span>}
                  {t.id !== "contact" && <span aria-hidden="true" className="rail-tip">{t.label}</span>}
                </Link>
                {t.id === "contact" && (
                  <div className="rail-menu">
                    <div className="rail-menu-card">
                      {LINKS.map((l, n) => (
                        <a key={l.label} href={l.href} {...(l.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })} style={{ "--n": n } as React.CSSProperties}>
                          <l.icon aria-hidden="true" className="size-[1.15rem]" />{l.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <ul className="rail-links">
          <li style={{ "--i": TABS.length } as React.CSSProperties}><ThemeButton /></li>
        </ul>
      </nav>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/75 backdrop-blur-xl lg:hidden">
        <div className="wrap flex h-16 items-center justify-between gap-3">
          <Link href="/#home" className="font-display text-[1.05rem] font-semibold tracking-tight">Hemant Agrawal</Link>
          <div className="flex items-center gap-2">
            <ContactButton className="min-h-11 rounded-full bg-text px-4 text-[0.9rem] font-semibold text-ink">Get in touch</ContactButton>
            <button type="button" aria-label="Open menu" onClick={() => { dialog.current?.showModal(); dialog.current?.querySelectorAll("nav svg.lucide").forEach(playIcon); }} className="-mr-2 grid size-11 place-items-center">
              <Menu className="size-6" />
            </button>
          </div>
        </div>
        <dialog ref={dialog} aria-label="Menu" className="menu m-0 h-dvh max-h-none w-full max-w-none bg-ink text-text backdrop:bg-ink">
          <div className="wrap flex h-16 items-center justify-end">
            <button type="button" aria-label="Close menu" onClick={() => dialog.current?.close()} className="-mr-2 grid size-11 place-items-center"><X className="size-6" /></button>
          </div>
          <nav aria-label="Mobile" className="wrap mt-2 flex flex-col">
            {TABS.map((t, i) => {
              const Icon = ICONS[t.id];
              return (
                <Link key={t.id} href={`/#${t.id}`} aria-current={current(i)} style={{ "--i": i } as React.CSSProperties} onClick={() => dialog.current?.close()} className="flex items-center gap-4 border-b border-line py-3 font-display text-[1.45rem] font-semibold tracking-tight aria-[current]:text-accent">
                  {Icon ? <Icon aria-hidden="true" strokeWidth={1.7} className="size-6" /> : <span aria-hidden="true" className="w-6 text-center text-base">HA</span>}{t.label}
                </Link>
              );
            })}
            <a href={withBase(PROFILE.resume)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7 self-start">View resume</a>
            <div className="mt-6"><ThemeChoices /></div>
          </nav>
        </dialog>
      </header>
    </>
  );
}
