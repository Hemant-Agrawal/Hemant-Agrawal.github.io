import { SectionHeading } from "@/components/motion/SectionHeading";
import { AgentCollab } from "./AgentCollab";
import { AgentGraph } from "./AgentGraph";

export function AgentLab() {
  return (
    <section id="agent-lab" className="section-y relative">
      <div aria-hidden="true" className="absolute inset-x-0 top-1/4 -z-10 h-1/2" style={{ background: "radial-gradient(55% 60% at 50% 50%, color-mix(in srgb,var(--color-sapphire) 20%,transparent), transparent 70%)" }} />
      <div className="wrap">
        <SectionHeading as="h1" title="Building Systems That Think, Act & Automate.">
          <p>An agent is a model with a job, a set of tools and clear limits. This is how I connect several of them so the result can be trusted.</p>
        </SectionHeading>
        <div className="mt-14 grid gap-5"><AgentGraph /><AgentCollab /></div>
      </div>
    </section>
  );
}
