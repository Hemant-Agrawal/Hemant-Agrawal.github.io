"use client";

import { useState } from "react";
import { LAYERS } from "@/lib/systems";
import { Live } from "@/components/motion/Live";
import { SectionHeading } from "@/components/motion/SectionHeading";

const PLATES = 5, GAP = 118, HW = 290, HH = 72, CX = 340, THICK = 11;
const top = (p: number) => 34 + p * GAP;
const iso = (p: number, u: number, v: number) => [CX + (u - v) * HW, top(p) + (u + v) * HH] as const;
const poly = (...pts: (readonly [number, number])[]) => pts.map((p) => p.join(",")).join(" ");

/** Nodes sit along the wide axis of the plate so their labels never collide. */
const spot = (n: (typeof LAYERS)[number]) => iso(n.plate, n.x, 1 - n.x);

export function Architecture() {
  const [active, setActive] = useState("orchestration");
  const node = LAYERS.find((l) => l.id === active)!;
  const Icon = node.icon;

  return (
    <section id="architecture" className="section-y">
      <div className="wrap">
        <SectionHeading title="Beyond Interfaces. Into Systems.">
          <p>The layers behind a typical AI-powered application. Pick one to see what it is responsible for.</p>
        </SectionHeading>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <Live>
            <svg viewBox="0 0 680 690" aria-hidden="true" className="w-full overflow-visible">
              <defs>
                <linearGradient id="plate" x1="0" x2="1" y1="0" y2="1"><stop stopColor="var(--plate-a)" /><stop offset="1" stopColor="var(--color-surface)" /></linearGradient>
                <linearGradient id="plate-on" x1="0" x2="1" y1="0" y2="1"><stop stopColor="var(--plate-on-a)" /><stop offset="1" stopColor="var(--plate-on-b)" /></linearGradient>
              </defs>
              {Array.from({ length: PLATES }, (_, k) => PLATES - 1 - k).map((p) => {
                const on = node.plate === p;
                const [t, r, b, l] = [iso(p, 0, 0), iso(p, 1, 0), iso(p, 1, 1), iso(p, 0, 1)];
                const down = (q: readonly [number, number]) => [q[0], q[1] + THICK] as const;
                const here = LAYERS.filter((n) => n.plate === p);
                const above = LAYERS.filter((n) => n.plate === p - 1);
                return (
                  <g key={p}>
                    <g className="transition-opacity duration-300" opacity={on ? 1 : 0.8}>
                      <polygon points={poly(l, b, r, down(r), down(b), down(l))} fill={on ? "var(--plate-on-side)" : "var(--plate-side)"} stroke="color-mix(in srgb,var(--color-muted) 25%,transparent)" />
                      <polygon points={poly(t, r, b, l)} fill={on ? "url(#plate-on)" : "url(#plate)"} fillOpacity={0.94} stroke={on ? "var(--color-accent)" : "color-mix(in srgb,var(--color-muted) 38%,transparent)"} strokeWidth={on ? 1.8 : 1} />
                    </g>
                    {here.map((n) => {
                      const [x, y] = spot(n);
                      const sel = n.id === active;
                      const s = 21, h = 17;
                      return (
                        <g key={n.id} onPointerEnter={() => setActive(n.id)} onClick={() => setActive(n.id)} className="cursor-pointer">
                          {above.map((a) => {
                            const [ax, ay] = spot(a);
                            const lit = sel || a.id === active;
                            return <line key={a.id} x1={x} y1={y - h} x2={ax} y2={ay + 8} className="flow-line pointer-events-none" stroke={lit ? "var(--color-accent)" : "var(--color-sapphire)"} strokeWidth={lit ? 2.6 : 1.6} strokeLinecap="round" opacity={lit ? 1 : 0.4} />;
                          })}
                          <polygon points={poly([x - s, y - h], [x, y - h + s / 2], [x, y + s / 2], [x - s, y])} fill={sel ? "var(--cube-on-l)" : "var(--cube-l)"} />
                          <polygon points={poly([x + s, y - h], [x, y - h + s / 2], [x, y + s / 2], [x + s, y])} fill={sel ? "var(--cube-on-r)" : "var(--cube-r)"} />
                          <polygon points={poly([x, y - h - s / 2], [x + s, y - h], [x, y - h + s / 2], [x - s, y - h])} fill={sel ? "var(--cube-on-t)" : "var(--cube-t)"} />
                          <text x={x} y={y + 31} textAnchor="middle" fontSize="14.5" fontWeight="600" fill={sel ? "var(--color-text)" : "var(--color-soft)"} className="max-sm:hidden">
                            {n.name.replace(/ Layer$/, "").replace("External Tools and APIs", "Tools and APIs").replace("Application Database", "App Database").replace("Vector Database", "Vector DB")}
                          </text>
                          <rect x={x - 60} y={y - 34} width={120} height={72} fill="transparent" />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </Live>

          <div>
            <div aria-live="polite" className="glass min-h-[15rem] rounded-panel p-6 sm:min-h-[13.5rem] sm:p-7">
              <h3 className="flex items-center gap-3 text-2xl"><Icon aria-hidden="true" strokeWidth={1.5} className="size-7 shrink-0 text-accent" />{node.name}</h3>
              <p className="mt-4 text-soft">{node.desc}</p>
              <p className="mt-4 text-[0.92rem] text-muted">{node.mine ? <>What I have used here: <span className="text-text">{node.mine}</span></> : "Shown as part of the reference design. Not yet in my published work."}</p>
            </div>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2">
              {LAYERS.map((l) => (
                <li key={l.id}>
                  <button type="button" aria-pressed={l.id === active} onClick={() => setActive(l.id)} onFocus={() => setActive(l.id)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(l.id)}
                    className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[0.95rem] font-medium text-muted transition-colors aria-pressed:bg-sapphire/20 aria-pressed:text-text">
                    <l.icon aria-hidden="true" strokeWidth={1.6} className="size-[1.1rem] shrink-0" />{l.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
