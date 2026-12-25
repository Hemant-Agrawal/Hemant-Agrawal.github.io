import { WORKFLOWS } from "@/lib/systems";
import { Live } from "@/components/motion/Live";
import { SectionHeading } from "@/components/motion/SectionHeading";

export function Automation() {
  return (
    <section id="automation" className="section-y">
      <div className="wrap">
        <SectionHeading title="Turning Repetitive Work Into Intelligent Workflows." className="[&_h2]:max-w-[21ch]">
          <p>Four example architectures. In each one, ordinary code does the predictable work and a model handles only the part that needs judgement.</p>
        </SectionHeading>
        <div className="mt-14 border-t border-line">
          {WORKFLOWS.map((w) => (
            <Live key={w.n} className="border-b border-line py-11 lg:py-14">
              <article>
                <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_1.35fr]">
                  <div>
                    <p className="text-[0.95rem] text-muted">Workflow {w.n}</p>
                    <h3 className="mt-1.5 text-[clamp(1.5rem,2.5vw,2rem)]">{w.title}</h3>
                  </div>
                  <div>
                    <p className="max-w-[64ch] text-[#c3c8d3]">{w.body}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">{w.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                  </div>
                </div>
                <ol className="mt-9 flex flex-col lg:flex-row lg:items-center">
                  {w.nodes.map((n, i) => (
                    <li key={n} className="contents">
                      {i > 0 && (
                        <span aria-hidden="true" className="contents">
                          <span className="wire wire-y ml-7 h-7 w-0.5 lg:hidden" style={{ "--d": `${i * 0.4}s` } as React.CSSProperties} />
                          <span className="wire hidden h-0.5 min-w-6 flex-1 lg:block" style={{ "--d": `${i * 0.4}s` } as React.CSSProperties} />
                        </span>
                      )}
                      <span className={`rounded-xl border bg-surface px-5 py-3.5 font-semibold leading-snug lg:text-center ${n === "Human Approval" ? "border-violet/70 bg-violet/10" : i === 0 || i === w.nodes.length - 1 ? "border-cyan/45" : "border-line"}`}>{n}</span>
                    </li>
                  ))}
                </ol>
              </article>
            </Live>
          ))}
        </div>
      </div>
    </section>
  );
}
