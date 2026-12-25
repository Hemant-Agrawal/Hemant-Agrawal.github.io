import { BrainCircuit, Layers, MonitorSmartphone, Network, ServerCog, Workflow } from "lucide-react";
import { DOMAINS } from "@/lib/content";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { Tilt } from "@/components/motion/Tilt";

const ICONS = { fullstack: Layers, llm: BrainCircuit, agents: Network, automation: Workflow, backend: ServerCog, frontend: MonitorSmartphone };
const TONE = { fullstack: "text-sapphire", llm: "text-accent", agents: "text-gold", automation: "text-accent", backend: "text-sapphire", frontend: "text-gold" };

export function Expertise() {
  return (
    <section id="expertise" className="section-y relative">
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: "radial-gradient(50% 45% at 20% 40%, color-mix(in srgb,var(--color-warm) 12%,transparent), transparent 70%), radial-gradient(45% 40% at 85% 65%, color-mix(in srgb,var(--color-sapphire) 13%,transparent), transparent 70%)" }} />
      <div className="wrap">
        <SectionHeading title="My Engineering Ecosystem">
          <p>Tools I have used in a job, a project or my own infrastructure, plus what I have learned recently.</p>
        </SectionHeading>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((d) => {
            const Icon = ICONS[d.id];
            return (
              <Tilt key={d.id} className="glass flex flex-col rounded-panel p-6 sm:p-7">
                <Icon aria-hidden="true" strokeWidth={1.4} className={`draw-icon size-11 ${TONE[d.id]}`} />
                <h3 className="mt-6 text-[1.35rem]">{d.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {d.skills.map((s) => <li key={s} className="chip">{s}</li>)}
                </ul>
                <p className="mt-auto pt-6 text-[0.9rem] text-muted">{d.proof}</p>
              </Tilt>
            );
          })}
        </div>
      </div>
    </section>
  );
}
