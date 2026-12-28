import { ArrowRight, AudioLines, ChartCandlestick } from "lucide-react";
import { BUILDING } from "@/lib/content";
import { ContactButton } from "@/components/contact/ContactDialog";
import { Live } from "@/components/motion/Live";

const ICONS = { power: ChartCandlestick, voice: AudioLines } as Record<string, typeof AudioLines>;

/** The agents being built now. Shown as planned work: no outcomes until there are some. */
export function InProgress({ as: Title = "h2" }: { as?: "h2" | "h4" }) {
  return (
    <ul className="grid gap-5 lg:grid-cols-2">
      {BUILDING.map((b) => {
        const Icon = ICONS[b.id];
        return (
          <li key={b.id}>
            <Live className="building glass flex h-full flex-col rounded-[26px] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-16 place-items-center rounded-2xl border border-gold/40 bg-gold/10 text-gold"><Icon aria-hidden="true" strokeWidth={1.6} className="size-8" /></span>
                <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/60 px-3.5 py-1 text-[0.88rem] font-semibold text-gold"><span aria-hidden="true" className="pulse-dot" />In progress</span>
              </div>
              <p className="mt-6 text-[0.95rem] font-semibold text-gold">{b.client}</p>
              <Title className="mt-1.5 text-[clamp(1.5rem,2.4vw,2rem)]">{b.title}</Title>
              <p className="mt-2 max-w-[46ch] text-lg text-soft">{b.note}</p>
              <ol aria-label={`Planned flow for ${b.title}`} className="mt-7 hidden sm:flex sm:items-center">
                {b.flow.map((f, i) => (
                  <li key={f} className={`flex items-center ${i ? "grow" : ""}`}>
                    {i > 0 && <span aria-hidden="true" className="wire h-0.5 min-w-4 grow" style={{ "--d": `${i * 0.5}s` } as React.CSSProperties} />}
                    <span className="rounded-xl border border-text/15 bg-ink/65 px-3.5 py-2.5 text-[0.92rem] font-semibold">{f}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-auto pt-6">
                <ContactButton source={`In progress card (${b.title}) - Need an agent like this?`} topic="Build an AI agent" className="card-cta inline-flex min-h-11 items-center gap-2 font-semibold">Need an agent like this?<ArrowRight aria-hidden="true" className="size-4" /></ContactButton>
              </div>
            </Live>
          </li>
        );
      })}
    </ul>
  );
}
