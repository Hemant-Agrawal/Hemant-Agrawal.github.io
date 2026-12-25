"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Briefcase, GraduationCap, Rocket } from "lucide-react";
import { JOURNEY, PROFILE } from "@/lib/content";
import { useIsoLayoutEffect } from "@/lib/hooks";
import { withBase } from "@/lib/withBase";
import { KnowMore } from "./KnowMore";
import { YearsCount } from "@/components/YearsCount";
import { SectionHeading } from "@/components/motion/SectionHeading";

const KIND = {
  work: { icon: Briefcase, tone: "text-cyan border-cyan/50", label: "Work" },
  education: { icon: GraduationCap, tone: "text-[#a98bff] border-violet/60", label: "Education" },
  award: { icon: Award, tone: "text-cyan border-cyan/70", label: "Recognition" },
  milestone: { icon: Rocket, tone: "text-[#7ba6ff] border-blue/70", label: "Milestone" },
};

export function Journey({ detailed = false }: { detailed?: boolean }) {
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(line.current, { scaleY: 0, ease: "none", scrollTrigger: { trigger: list.current, start: "top 70%", end: "bottom 70%", scrub: true } });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" className="section-y">
      <div className="wrap grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading as={detailed ? "h1" : "h2"} title="Engineering Experience & Journey" className="[&_h1]:max-w-[11ch] [&_h2]:max-w-[11ch]">
            <p className="max-w-[40ch]"><YearsCount /> years across three companies, from first React components to owning modules end to end.</p>
          </SectionHeading>
          <div className="mt-8 flex flex-wrap gap-3">
            {!detailed && <KnowMore href="/experience" about="my experience" />}
            <a href={withBase(PROFILE.resume)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View resume</a>
          </div>
        </div>

        <ol ref={list} className="relative">
          <span aria-hidden="true" className="absolute bottom-0 left-[1.3125rem] top-2 w-0.5 bg-line" />
          <span ref={line} aria-hidden="true" className="absolute bottom-0 left-[1.3125rem] top-2 w-0.5 origin-top bg-gradient-to-b from-cyan via-blue to-violet shadow-[0_0_14px_rgb(0_217_255/0.6)]" />
          {JOURNEY.map((j) => {
            const k = KIND[j.kind];
            return (
              <li key={j.title + j.when} className="relative pb-12 pl-[4.25rem] last:pb-0">
                <span className={`absolute left-0 top-0 grid size-11 place-items-center rounded-full border bg-surface ${k.tone}`}>
                  <k.icon aria-hidden="true" strokeWidth={1.6} className="size-5" /><span className="sr-only">{k.label}</span>
                </span>
                <p className="text-[0.95rem] text-muted">{j.when}</p>
                <h3 className="mt-1 text-[1.4rem]">{j.title}</h3>
                <p className="mt-1 font-medium text-[#c3c8d3]">{j.org}</p>
                <p className="mt-3 max-w-[60ch] text-muted">{j.summary}</p>
                {detailed && j.points && (
                  <ul className="mt-4 grid max-w-[62ch] list-disc gap-2 pl-5 text-[#c3c8d3] marker:text-cyan">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
