import { LOGOS } from "@/lib/logos";
import { Live } from "@/components/motion/Live";

export function TechBubbles() {
  return (
    <section aria-labelledby="tech-title" className="relative border-y border-line bg-surface/30 py-14 sm:py-16">
      <div className="wrap">
        <h2 id="tech-title" className="text-center font-display text-[clamp(1.35rem,2.4vw,1.9rem)]">The AI and engineering stack I work with</h2>
        <Live>
          <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap items-start justify-center gap-x-5 gap-y-7 sm:gap-x-8">
            {LOGOS.map((l, i) => (
              <li key={l.id} className="bubble w-[4.9rem] text-center sm:w-24" style={{ "--c": l.color, "--dur": `${5 + (i % 4) * 0.9}s`, "--d": `${-(i * 0.8)}s` } as React.CSSProperties}>
                <span className={`bubble-glass mx-auto grid place-items-center rounded-full ${l.ai ? "size-[4.6rem] sm:size-[5.6rem]" : "size-[4rem] sm:mt-3 sm:size-[4.4rem]"}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-[44%]" fill={l.color} fillRule="evenodd"><path d={l.d} /></svg>
                </span>
                <span className="mt-3 block text-[0.88rem] text-[#c3c8d3]">{l.name}</span>
              </li>
            ))}
          </ul>
        </Live>
      </div>
    </section>
  );
}
