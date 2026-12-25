"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, Cog, Play, UserRound, Wrench, type LucideIcon } from "lucide-react";
import { AGENTS, OrchestratorIcon, PIPELINE, type PipelineId } from "@/lib/systems";
import { useMedia } from "@/lib/hooks";
import { Live } from "@/components/motion/Live";

type Point = [x: number, y: number];
type GraphNode = { id: string; name: string; icon: LucideIcon; desc: string; uses?: string; stage: number; at: Point };

const CORE: { id: PipelineId; icon: LucideIcon; stage: number; wide: Point; tall: Point }[] = [
  { id: "input", icon: UserRound, stage: 0, wide: [6, 50], tall: [50, 4] },
  { id: "orchestrator", icon: OrchestratorIcon, stage: 1, wide: [22.5, 50], tall: [50, 17] },
  { id: "tools", icon: Wrench, stage: 3, wide: [67.5, 50], tall: [50, 73.5] },
  { id: "execution", icon: Cog, stage: 4, wide: [81, 50], tall: [50, 85] },
  { id: "result", icon: CircleCheck, stage: 5, wide: [94, 50], tall: [50, 96] },
];

/** The agents the sample request would use. */
const SAMPLE = new Set(["research", "data", "knowledge"]);
const agentWide = (i: number): Point => [45, 7 + i * (86 / 6)];
const agentTall = (i: number): Point => [i === 6 ? 50 : i % 2 ? 75.5 : 24.5, 31 + Math.floor(i / 2) * 9.8];

const STATE = {
  idle: { label: "", ring: "border-line", dot: "bg-muted/60" },
  working: { label: "Working", ring: "border-accent shadow-[0_0_30px_-4px_color-mix(in_srgb,var(--color-accent)_75%,transparent)]", dot: "bg-accent shadow-[0_0_10px_var(--color-accent)]" },
  done: { label: "Done", ring: "border-sapphire/70", dot: "bg-sapphire" },
};

export function AgentGraph() {
  const tall = useMedia("(max-width: 1179px)");
  const [selected, setSelected] = useState("orchestrator");
  const [stage, setStage] = useState<number | null>(null);

  useEffect(() => {
    if (stage === null || stage > 5) return;
    const t = setTimeout(() => setStage(stage + 1), stage === 2 ? 1900 : 1100);
    return () => clearTimeout(t);
  }, [stage]);

  const nodes: GraphNode[] = [
    ...CORE.map((c) => ({ ...PIPELINE[c.id], id: c.id, icon: c.icon, stage: c.stage, at: tall ? c.tall : c.wide })),
    ...AGENTS.map((a, i) => ({ ...a, stage: 2, at: tall ? agentTall(i) : agentWide(i) })),
  ];
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const edges: [string, string][] = [
    ["input", "orchestrator"],
    ...AGENTS.flatMap((a): [string, string][] => [["orchestrator", a.id], [a.id, "tools"]]),
    ["tools", "execution"],
    ["execution", "result"],
  ];

  const stateOf = (n: GraphNode): keyof typeof STATE => {
    if (stage === null || (n.stage === 2 && !SAMPLE.has(n.id))) return "idle";
    return stage === n.stage ? "working" : stage > n.stage ? "done" : "idle";
  };
  const path = ([x1, y1]: Point, [x2, y2]: Point) =>
    tall
      ? `M${x1} ${y1} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`
      : `M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;

  const info = byId[selected];
  const running = stage !== null && stage <= 5;

  return (
    <div className="glass overflow-hidden rounded-panel">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
        <div>
          <h2 className="text-lg" style={{ letterSpacing: "-0.02em" }}>Agent architecture</h2>
          <p className="text-[0.9rem] text-muted">A reference design. No agents are running on this page.</p>
        </div>
        <button type="button" className="btn btn-ghost !min-h-11 !py-2" disabled={running} onClick={() => setStage(0)}>
          <Play aria-hidden="true" className="size-4" />
          {running ? "Tracing…" : stage === null ? "Trace a sample request" : "Trace it again"}
        </button>
      </div>

      <Live className="relative mx-auto h-[53rem] w-full bg-[radial-gradient(color-mix(in_srgb,var(--color-muted)_13%,transparent)_1px,transparent_1px)] [background-size:26px_26px] min-[1180px]:h-[37rem]">
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {edges.map(([a, b]) => {
            const lit = selected === a || selected === b;
            const active = stateOf(byId[a]) !== "idle" && stateOf(byId[b]) !== "idle";
            const d = path(byId[a].at, byId[b].at);
            return (
              <g key={a + b} fill="none" className="transition-opacity duration-300" opacity={active || lit ? 1 : 0.5}>
                <path d={d} vectorEffect="non-scaling-stroke" stroke={active ? "var(--color-sapphire)" : "color-mix(in srgb,var(--color-muted) 40%,transparent)"} strokeWidth={active ? 2 : 1} />
                <path d={d} vectorEffect="non-scaling-stroke" className="flow-line" stroke={active || lit ? "var(--color-accent)" : "var(--color-sapphire)"} strokeWidth={2.5} strokeLinecap="round" />
              </g>
            );
          })}
        </svg>

        <ul>
          {nodes.map((n) => {
            const s = STATE[stateOf(n)];
            const Icon = n.icon;
            const agent = n.stage === 2;
            return (
              <li key={n.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.at[0]}%`, top: `${n.at[1]}%` }}>
                <button
                  type="button"
                  aria-pressed={selected === n.id}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setSelected(n.id)}
                  onFocus={() => setSelected(n.id)}
                  onClick={() => setSelected(n.id)}
                  className={`flex items-center border bg-raised text-left leading-tight transition-[border-color,box-shadow,background-color] duration-300 hover:bg-hover aria-pressed:bg-hover ${s.ring} ${
                    agent
                      ? "w-[9.3rem] gap-2.5 rounded-xl px-3 py-2.5 text-[0.84rem] font-medium min-[1180px]:w-56 min-[1180px]:text-[0.92rem]"
                      : "w-52 gap-3 rounded-2xl px-4 py-3 text-[0.92rem] font-semibold min-[1180px]:w-[7.9rem] min-[1180px]:flex-col min-[1180px]:py-5 min-[1180px]:text-center"
                  }`}
                >
                  <Icon aria-hidden="true" strokeWidth={1.6} className={`shrink-0 ${agent ? "size-5 text-accent" : "size-6 text-gold"}`} />
                  <span className="grow">{n.name}</span>
                  <span className={`size-2 shrink-0 rounded-full transition-colors duration-300 ${s.dot}`}><span className="sr-only">{s.label}</span></span>
                </button>
              </li>
            );
          })}
        </ul>
      </Live>

      <div aria-live="polite" className="min-h-[9.5rem] border-t border-line bg-ink/50 px-5 py-6 sm:min-h-[7.5rem] sm:px-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={info.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }} className="grid gap-x-10 gap-y-2 sm:grid-cols-[15rem_1fr_auto]">
            <p className="font-display text-lg font-semibold">{info.name}</p>
            <p className="max-w-[62ch] text-soft">{info.desc}</p>
            {info.uses && <p className="text-[0.9rem] text-muted sm:max-w-44 sm:text-right">Uses {info.uses}</p>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
