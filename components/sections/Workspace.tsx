import { SectionHeading } from "@/components/motion/SectionHeading";
import { Terminal } from "./Terminal";

const CODE = `// An example of how I structure an agent workflow.
export async function triage(message: Message) {
  const { intent, risk } = await classify(message);
  const context = await knowledge.search(intent);

  const draft = await agent.run({
    goal: "Resolve the customer's request",
    context,
    tools: [orders.lookup, refunds.propose],
    maxSteps: 6,
  });

  // The model proposes. A person decides.
  if (risk === "high" || !draft.confident) {
    return approvals.request(draft);
  }

  return replies.send(draft);
}`;

const TOKEN = /(\/\/.*$)|("[^"]*")|\b(export|async|function|const|await|if|return)\b|\b(\d+)\b|(\w+)(?=\()/gm;
const TONES = ["text-muted", "text-code-string", "text-gold", "text-code-number", "text-accent"];

function highlight(src: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of src.matchAll(TOKEN)) {
    const kind = m.slice(1).findIndex(Boolean);
    out.push(src.slice(last, m.index), <span key={m.index} className={TONES[kind]}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  return [...out, src.slice(last)];
}

export function Workspace() {
  return (
    <section id="workspace" className="section-y">
      <div className="wrap">
        <SectionHeading title="Behind Every Intelligent Product Is an Engineering Mindset." className="[&_h2]:max-w-[22ch]" />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Terminal />
          <figure className="glass flex min-w-0 flex-col overflow-hidden rounded-panel lg:h-[33.5rem]">
            <figcaption className="border-b border-line px-5 py-3 font-mono text-[0.86rem] text-muted">triage.workflow.ts</figcaption>
            <pre tabIndex={0} aria-label="Example agent workflow code" className="grow overflow-auto px-5 py-4 font-mono text-[0.82rem] leading-[1.62]"><code>{highlight(CODE)}</code></pre>
          </figure>
        </div>
        <p className="mt-4 text-[0.92rem] text-muted">The terminal answers a few built-in commands in your browser. The code is an example and does not run.</p>
      </div>
    </section>
  );
}
