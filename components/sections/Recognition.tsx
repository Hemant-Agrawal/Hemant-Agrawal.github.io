import { ArrowUpRight, Medal, Star } from "lucide-react";
import { CERTIFICATE, RECOGNITION } from "@/lib/content";

const ICONS = [Medal, Star];

/** Awards given to me. Company awards live in the FDE section and stay separate. */
export function Recognition() {
  return (
    <section id="recognition" aria-labelledby="recognition-title" className="wrap py-10">
      <div className="glass relative overflow-hidden rounded-[26px] p-6 sm:p-10">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(55% 130% at 0% 0%, rgb(57 123 255 / 0.28), transparent 70%), radial-gradient(45% 120% at 100% 100%, rgb(137 92 255 / 0.2), transparent 70%)" }} />
        <div className="relative">
          <h2 id="recognition-title" className="text-xl !tracking-[-0.02em] text-[#c3c8d3]">Recognition</h2>
          <ul className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            {RECOGNITION.map((r, i) => {
              const Icon = ICONS[i] ?? Star;
              return (
                <li key={r.title} className={`flex items-start gap-5 ${i ? "border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0" : ""}`}>
                  <span className={`grid size-14 shrink-0 place-items-center rounded-full border bg-ink/60 ${i ? "border-violet/60 text-[#a98bff]" : "border-cyan/60 text-cyan shadow-[0_0_30px_-4px_rgb(0_217_255/0.55)]"}`}>
                    <Icon aria-hidden="true" strokeWidth={1.5} className="size-7" />
                  </span>
                  <div>
                    <h3 className={i ? "text-2xl" : "text-[clamp(1.8rem,3.6vw,2.9rem)]"}>{r.title}</h3>
                    <p className="mt-2 text-lg text-[#c3c8d3]">{r.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-9 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line pt-6 text-[#c3c8d3]">
            <span>Certificate: <span className="font-semibold text-text">{CERTIFICATE.title}</span>, {CERTIFICATE.by}</span>
            <a className="text-link inline-flex items-center gap-1.5" href={CERTIFICATE.href} target="_blank" rel="noopener noreferrer">View certificate<ArrowUpRight aria-hidden="true" className="size-4" /></a>
          </p>
        </div>
      </div>
    </section>
  );
}
