"use client";

import { useState, type CSSProperties } from "react";
import { COLLAB } from "@/lib/systems";

export function AgentCollab() {
  const [i, setI] = useState(4);
  const { steps, lanes, columns, task } = COLLAB;
  const now = steps[i];

  return (
    <div className="glass rounded-panel p-5 sm:p-8">
      <div className="grid gap-x-12 gap-y-3 lg:grid-cols-2">
        <h3 className="text-2xl">How agents share one task</h3>
        <p className="text-muted">Drag the slider to walk through an example. The request: <span className="text-text">“{task}”</span></p>
      </div>

      <div aria-hidden="true" className="mt-9 grid gap-1.5">
        {lanes.map((lane, l) => (
          <div key={lane} className="grid items-center gap-x-5 gap-y-1 sm:grid-cols-[10.5rem_1fr]">
            <span className={`text-[0.9rem] transition-colors ${now.lane === l ? "text-text" : "text-muted"}`}>{lane}</span>
            <div className="relative h-7 rounded-lg bg-text/[0.03] sm:h-11">
              {steps.map((s, k) => s.lane === l && (
                <button
                  key={s.label}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setI(k)}
                  style={{ left: `${(s.from / columns) * 100}%`, width: `calc(${((s.to - s.from) / columns) * 100}% - 4px)` }}
                  className={`absolute inset-y-0 truncate rounded-lg border px-2.5 text-left text-[0.84rem] font-medium transition-colors duration-300 ${
                    k === i ? "border-accent bg-accent/20 text-text shadow-[0_0_26px_-6px_var(--color-accent)]"
                    : k < i ? "border-sapphire/50 bg-sapphire/20 text-text"
                    : "border-dashed border-muted/40 text-muted"
                  }`}
                >
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 sm:pl-[11.75rem]">
        <input
          type="range" min={0} max={steps.length - 1} step={1} value={i}
          onChange={(e) => setI(+e.target.value)}
          aria-label="Step in the example"
          aria-valuetext={`Step ${i + 1} of ${steps.length}. ${lanes[now.lane]}: ${now.label}`}
          className="scrub"
          style={{ "--fill": `${(i / (steps.length - 1)) * 100}%` } as CSSProperties}
        />
        <p aria-live="polite" className="mt-3 min-h-[5rem] max-w-[60ch] text-lg sm:min-h-[3.6rem]">
          <span className="font-semibold">{now.label}.</span> <span className="text-soft">{now.note}</span>
        </p>
      </div>
    </div>
  );
}
