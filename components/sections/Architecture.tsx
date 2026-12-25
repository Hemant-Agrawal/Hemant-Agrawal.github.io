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
                <linearGradient id="plate" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#1d2740" /><stop offset="1" stopColor="#10131a" /></linearGradient>
                <linearGradient id="plate-on" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#2456c4" /><stop offset="1" stopColor="#3a2a80" /></linearGradient>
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
                      <polygon points={poly(l, b, r, down(r), down(b), down(l))} fill={on ? "#1a3f94" : "#0c0f16"} stroke="rgb(146 153 168 / 0.25)" />
                      <polygon points={poly(t, r, b, l)} fill={on ? "url(#plate-on)" : "url(#plate)"} fillOpacity={0.94} stroke={on ? "#00d9ff" : "rgb(146 153 168 / 0.38)"} strokeWidth={on ? 1.8 : 1} />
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
                            return <line key={a.id} x1={x} y1={y - h} x2={ax} y2={ay + 8} className="flow-line pointer-events-none" stroke={lit ? "#00d9ff" : "#5f8fff"} strokeWidth={lit ? 2.6 : 1.6} strokeLinecap="round" opacity={lit ? 1 : 0.4} />;
                          })}
                          <polygon points={poly([x - s, y - h], [x, y - h + s / 2], [x, y + s / 2], [x - s, y])} fill={sel ? "#0092c4" : "#26345c"} />
                          <polygon points={poly([x + s, y - h], [x, y - h + s / 2], [x, y + s / 2], [x + s, y])} fill={sel ? "#0074a8" : "#1b2646"} />
                          <polygon points={poly([x, y - h - s / 2], [x + s, y - h], [x, y - h + s / 2], [x - s, y - h])} fill={sel ? "#7cecff" : "#5f7fce"} />
                          <text x={x} y={y + 31} textAnchor="middle" fontSize="14.5" fontWeight="600" fill={sel ? "#ffffff" : "#c3c8d3"} className="max-sm:hidden">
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
              <h3 className="flex items-center gap-3 text-2xl"><Icon aria-hidden="true" strokeWidth={1.5} className="size-7 shrink-0 text-cyan" />{node.name}</h3>
              <p className="mt-4 text-[#c3c8d3]">{node.desc}</p>
              <p className="mt-4 text-[0.92rem] text-muted">{node.mine ? <>What I have used here: <span className="text-text">{node.mine}</span></> : "Shown as part of the reference design. Not yet in my published work."}</p>
            </div>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2">
              {LAYERS.map((l) => (
                <li key={l.id}>
                  <button type="button" aria-pressed={l.id === active} onClick={() => setActive(l.id)} onFocus={() => setActive(l.id)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(l.id)}
                    className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[0.95rem] font-medium text-muted transition-colors aria-pressed:bg-blue/20 aria-pressed:text-text">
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
