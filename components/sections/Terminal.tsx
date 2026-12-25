"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { DOMAINS, PROFILE, PROJECTS } from "@/lib/content";
import { useInView } from "@/lib/hooks";

type Entry = { cmd: string; out: ReactNode };

const COMMANDS: Record<string, () => ReactNode> = {
  help: () => "Try: whoami, skills, projects, contact, initialize developer-profile, clear",
  whoami: () => `${PROFILE.name}. ${PROFILE.role} at ${PROFILE.employer}. Builds full-stack products with AI in them.`,
  skills: () => DOMAINS.map((d) => <span key={d.id} className="block">{d.title}: <span className="text-muted">{d.skills.slice(0, 5).join(", ")}</span></span>),
  projects: () => PROJECTS.map((p) => <span key={p.slug} className="block">{p.title}: <span className="text-muted">{p.headline}</span></span>),
  contact: () => <>Email <a className="underline decoration-cyan underline-offset-4" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></>,
};

const BOOT = "initialize developer-profile";
const BOOT_LINES = ["Loading engineering capabilities...", "Full-stack systems: Ready", "AI integrations: Ready", "Agent orchestration: Ready", "Automation workflows: Ready", "Product engineering: Ready", "", "Status: Ready to build."];

const bootOutput = (lines: number) => BOOT_LINES.slice(0, lines).map((l, i) => {
  const [a, b] = l.split(": ");
  return <span key={i} className="block min-h-[1.6em]">{a}{b && <>: <span className="text-cyan">{b}</span></>}</span>;
});

export function Terminal() {
  const root = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const seen = useInView(root, "-20% 0px");
  const [boot, setBoot] = useState(0);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [showBoot, setShowBoot] = useState(true);
  const [draft, setDraft] = useState("");
  const total = BOOT.length + BOOT_LINES.length * 5;

  useEffect(() => {
    if (!seen || boot >= total) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setBoot(total); return; }
    const t = setTimeout(() => setBoot((b) => b + 1), 38);
    return () => clearTimeout(t);
  }, [seen, boot, total]);

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [entries, boot]);

  const run = (e: FormEvent) => {
    e.preventDefault();
    const cmd = draft.trim();
    setDraft("");
    if (!cmd) return;
    setBoot(total);
    const key = cmd.toLowerCase();
    if (key === "clear") { setEntries([]); setShowBoot(false); return; }
    const out = key === BOOT ? bootOutput(BOOT_LINES.length)
      : Object.hasOwn(COMMANDS, key) ? COMMANDS[key]()
      : `Command not found: ${cmd}. Type help to see what works.`;
    setEntries((x) => [...x, { cmd, out }]);
  };

  const prompt = <span className="text-[#a98bff]">$ </span>;
  return (
    <div ref={root} className="glass flex h-[25rem] flex-col lg:h-[33.5rem] overflow-hidden rounded-panel font-mono text-[0.86rem] leading-relaxed">
      <p className="border-b border-line px-5 py-3 text-muted">Terminal</p>
      <div ref={log} data-lenis-prevent tabIndex={0} role="log" aria-label="Terminal output" className="grow overflow-y-auto px-5 py-4">
        {showBoot && <div>{prompt}{BOOT.slice(0, boot)}<div className="mt-1 text-[#c3c8d3]">{bootOutput(Math.max(0, Math.floor((boot - BOOT.length) / 5)))}</div></div>}
        {entries.map((x, i) => <div key={i} className="mt-3">{prompt}{x.cmd}<div className="mt-1 text-[#c3c8d3]">{x.out}</div></div>)}
      </div>
      <form onSubmit={run} className="flex items-center gap-2 border-t border-line px-5 focus-within:bg-white/[0.03]">
        <label htmlFor="terminal-input" className="text-[#a98bff]">$<span className="sr-only"> Terminal command</span></label>
        <input ref={input} id="terminal-input" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type help and press Enter" autoComplete="off" autoCapitalize="off" spellCheck={false} className="h-13 grow bg-transparent text-base outline-none placeholder:text-[#7d8493] sm:text-[0.86rem]" />
      </form>
    </div>
  );
}
