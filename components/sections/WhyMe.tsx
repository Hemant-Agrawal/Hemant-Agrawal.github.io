"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Blocks, Building2, Eye, Gauge, MessageCircle, Package, ShieldCheck, TrendingUp, UserSearch, UsersRound, Code, type LucideIcon } from "lucide-react";
import { PROFILE } from "@/lib/content";
import { withBase } from "@/lib/withBase";
import { ContactButton } from "@/components/contact/ContactDialog";

type Reason = { icon: LucideIcon; title: string; body: string; href: string; link: string };
type Audience = { id: string; tab: string; icon: LucideIcon; title: string; reasons: Reason[]; actions: ReactNode };

/** Reasons restate facts from lib/content.ts, picked for who is reading. Link straight to one with /?for=<id>. */
const AUDIENCES: Audience[] = [
  {
    id: "business", tab: "I run a business", icon: Building2,
    title: "Your team stops doing the copy-paste work",
    reasons: [
      { icon: MessageCircle, title: "Built on tools you already use", body: "One dietitian's new patients share their details in a WhatsApp chat. No new app for anyone to learn.", href: "/projects/whatsapp-patient-onboarding", link: "See that project" },
      { icon: Eye, title: "You see it early", body: "I start with the people who do the work, then put a working version in your hands and improve it with you.", href: "/#fde", link: "How I work" },
      { icon: ShieldCheck, title: "People stay in charge", body: "I design agents to ask a person before anything risky, so you decide what goes out and what does not.", href: "/ai-lab", link: "How that works" },
    ],
    actions: <><ContactButton source="Why me, business tab - Tell me what slows you down" topic="Automate a workflow">Tell me what slows you down</ContactButton><a className="btn btn-ghost" href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer">Message me on WhatsApp</a></>,
  },
  {
    id: "hiring", tab: "I am hiring", icon: UserSearch,
    title: "An engineer who builds it and talks to the people using it",
    reasons: [
      { icon: TrendingUp, title: "Associate engineer to SDE 3", body: "Working as an engineer since 2020. SDE 3 at KnackLabs since January 2026, based in Hyderabad.", href: "/experience", link: "Full experience" },
      { icon: UsersRound, title: "Leads as well as builds", body: "Owns modules from architecture to release, reviews design proposals and mentors junior engineers.", href: "/experience", link: "What I do now" },
      { icon: Blocks, title: "Ships AI for real clients", body: "Started the AI assistant now used in a travel company's back office. Before that, led the frontend of three B2B SaaS modules.", href: "/projects/travel-back-office-assistant", link: "See that project" },
    ],
    actions: <><ContactButton source="Why me, hiring tab - Talk about a role" topic="Hire me for a role">Talk about a role</ContactButton><a className="btn btn-ghost" href={withBase(PROFILE.resume)} target="_blank" rel="noopener noreferrer">View resume</a></>,
  },
  {
    id: "engineering", tab: "I lead engineering", icon: Code,
    title: "AI work you can open and read",
    reasons: [
      { icon: Package, title: "An MCP server on npm", body: "One typed tool registry behind three entry points: a library, local stdio and stateless Streamable HTTP.", href: "/projects/whoami-mcp", link: "whoami-mcp" },
      { icon: ShieldCheck, title: "Model output is never trusted blindly", body: "FinanceTracker asks the model for a fixed JSON shape and keeps every entry pending until a person approves it.", href: "/projects/finance-tracker", link: "FinanceTracker" },
      { icon: Gauge, title: "Built to be run, not only shown", body: "My own Claude gateway adds auth, logging, rate limits and retries, with Grafana watching the containers.", href: "/homelab", link: "The homelab" },
    ],
    actions: <><ContactButton source="Why me, engineering tab - Talk about your product" topic="Build an AI agent">Talk about your product</ContactButton><a className="btn btn-ghost" href={PROFILE.github} target="_blank" rel="noopener noreferrer">Read my code</a></>,
  },
];

export function WhyMe() {
  const [on, setOn] = useState(AUDIENCES[0].id);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("for");
    if (AUDIENCES.some((a) => a.id === wanted)) setOn(wanted!);
  }, []);

  return (
    <section aria-label="Why work with me" className="section-home !pb-0">
      <div className="wrap">
        <div role="group" aria-label="Choose what describes you" className="flex flex-wrap gap-2">
          {AUDIENCES.map((a) => (
            <button key={a.id} type="button" aria-pressed={on === a.id} onClick={() => setOn(a.id)} className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-line px-5 font-semibold text-soft transition-colors hover:border-accent/60 hover:text-text aria-pressed:border-text aria-pressed:bg-text aria-pressed:text-ink">
              <a.icon aria-hidden="true" strokeWidth={1.7} className="size-5" />{a.tab}
            </button>
          ))}
        </div>
        {AUDIENCES.map((a) => (
          <div key={a.id} hidden={on !== a.id} className="why mt-8">
            <h2 className="max-w-[24ch] text-[clamp(1.9rem,3.4vw,2.75rem)]">{a.title}</h2>
            <ul className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-3">
              {a.reasons.map((r, i) => (
                <li key={r.title} style={{ "--i": i } as React.CSSProperties}>
                  <r.icon aria-hidden="true" strokeWidth={1.5} className="play size-8 text-accent" />
                  <h3 className="mt-4 text-xl">{r.title}</h3>
                  <p className="mt-2 text-muted">{r.body}</p>
                  <Link href={r.href} className="card-cta mt-1 inline-flex min-h-11 items-center gap-2 font-semibold">{r.link}<ArrowRight aria-hidden="true" className="size-4" /></Link>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">{a.actions}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
