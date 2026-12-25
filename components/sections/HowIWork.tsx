import { ArrowUpRight, Award } from "lucide-react";
import { KNACKLABS, STEPS } from "@/lib/content";
import { SectionHeading } from "@/components/motion/SectionHeading";

export function HowIWork() {
  return (
    <section id="fde" className="section-home">
      <div className="wrap">
        <SectionHeading title="I work next to your team until it works" className="heading-home [&_h2]:max-w-[20ch]" />
        <ol className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t-2 border-accent/50 pt-5">
              <h3 className="text-xl"><span className="mr-2.5 text-accent">{i + 1}</span>{s.title}</h3>
              <p className="mt-2 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="glass mt-10 flex flex-col gap-x-4 gap-y-3 rounded-[22px] p-5 sm:flex-row sm:items-center sm:px-7">
          <Award aria-hidden="true" strokeWidth={1.5} className="size-7 shrink-0 text-accent" />
          <span className="grow text-soft">I do this at KnackLabs (formerly CAW Studios), certified a <strong className="text-text">Best Firm for Forward Deployed Engineers</strong> by AIM in 2026, and an OpenAI Select Partner.</span>
          <a className="text-link inline-flex min-h-11 shrink-0 items-center gap-1.5" href={KNACKLABS.newsroom} target="_blank" rel="noopener noreferrer">Newsroom<ArrowUpRight aria-hidden="true" className="size-4" /></a>
        </p>
      </div>
    </section>
  );
}
