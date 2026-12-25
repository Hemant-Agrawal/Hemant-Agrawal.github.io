import { HOMELAB, PROJECTS } from "@/lib/content";
import { Live } from "@/components/motion/Live";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { KnowMore } from "./KnowMore";
import { Flow } from "./ProjectVisual";

const project = PROJECTS.find((p) => p.slug === "homelab-agent-stack")!;

export function Homelab({ full = false }: { full?: boolean }) {
  return (
    <section id="homelab" className="section-y">
      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading as={full ? "h1" : "h2"} title="The lab where I test agents for real.">
              <p>A self-hosted stack of Docker containers. It gives me a place to break things, ship things and learn what it takes to keep an agent running.</p>
            </SectionHeading>
            <div className="mt-9">
              {full ? <KnowMore href="/projects/homelab-agent-stack" about="the homelab case study" /> : <KnowMore href="/homelab" about="my homelab" />}
            </div>
          </div>
          <Live className="glass rounded-panel p-5 sm:p-8"><Flow project={project} /></Live>
        </div>
        {full && (
          <div className="mt-24 border-t border-line">
            {HOMELAB.map((g) => (
              <section key={g.group} className="grid gap-x-14 gap-y-7 border-b border-line py-12 lg:grid-cols-[16rem_1fr]">
                <div><h2 className="text-2xl">{g.group}</h2><p className="mt-2 text-muted">{g.note}</p></div>
                <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
                  {g.items.map((s) => <div key={s.name}><dt className="font-semibold">{s.name}</dt><dd className="mt-1 text-muted">{s.desc}</dd></div>)}
                </dl>
              </section>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
