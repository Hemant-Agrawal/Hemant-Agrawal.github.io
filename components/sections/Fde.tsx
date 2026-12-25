"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowUpRight, Award } from "lucide-react";
import { KNACKLABS, STAGES } from "@/lib/content";
import { useIsoLayoutEffect } from "@/lib/hooks";
import { SectionHeading } from "@/components/motion/SectionHeading";

export function Fde() {
  const root = useRef<HTMLElement>(null);
  const copy = useRef<HTMLParagraphElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const ctx = gsap.context(() => {
      SplitText.create(copy.current, {
        type: "words",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.words, {
            opacity: 0.22, stagger: 0.05, ease: "none",
            scrollTrigger: { trigger: copy.current, start: "top 82%", end: "bottom 50%", scrub: true },
          }),
      });
      gsap.from(line.current, {
        scaleY: 0, ease: "none",
        scrollTrigger: { trigger: "[data-stages]", start: "top 65%", end: "bottom 65%", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>("[data-stage]").forEach((el) => {
        gsap.from(el.querySelector("[data-dot]"), {
          backgroundColor: "var(--color-surface)", boxShadow: "0 0 0 0 color-mix(in srgb,var(--color-accent) 0%,transparent)", duration: 0.4,
          scrollTrigger: { trigger: el, start: "top 65%", toggleActions: "play none none reverse" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="fde" ref={root} className="section-y">
      <div className="wrap">
        <SectionHeading title="Forward Deployed. From Problem to Production." className="[&_h2]:max-w-[17ch]" />
        <div className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p ref={copy} className="font-display text-[clamp(1.35rem,2.3vw,1.9rem)] font-normal leading-[1.45] tracking-[-0.02em]">
              Forward deployed engineering means owning the outcome, not just the ticket. I bridge software engineering and
              artificial intelligence: sit with the problem, build the product, connect the agents, and stay until it works
              in real use.
            </p>
            <p className="mt-8 max-w-[52ch] text-lg text-muted">
              I don&apos;t just write code. I build intelligent systems that solve real-world problems.
            </p>
          </div>

          <ol data-stages className="relative">
            <span aria-hidden="true" className="absolute bottom-0 left-[1.1875rem] top-3 w-0.5 bg-line" />
            <span ref={line} aria-hidden="true" className="absolute bottom-0 left-[1.1875rem] top-3 w-0.5 origin-top bg-gradient-to-b from-sapphire via-accent to-gold" />
            {STAGES.map((s) => (
              <li key={s.n} data-stage className="relative pb-14 pl-16 last:pb-0">
                <span data-dot className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-accent/60 bg-tint font-display text-sm font-semibold shadow-[0_0_24px_0_color-mix(in_srgb,var(--color-accent)_45%,transparent)]">{s.n}</span>
                <h3 className="pt-1 text-2xl">{s.title}</h3>
                <p className="mt-3 max-w-[46ch] text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="glass mt-20 rounded-[26px] p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
            <div>
              <h3 className="text-[clamp(1.6rem,2.8vw,2.3rem)]">My role at KnackLabs</h3>
              <p className="mt-4 text-soft">
                My title is SDE 3, and most of my work is now forward deployed.
              </p>
              <p className="mt-4 text-muted">
                KnackLabs, formerly CAW Studios, is an AI transformation company that embeds forward deployed engineers in
                client teams. In September 2026 it hosted The FDE Playbook in Bengaluru, with practitioners from OpenAI, Palantir and Sarvam.
              </p>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <a className="text-link inline-flex items-center gap-1.5" href={KNACKLABS.newsroom} target="_blank" rel="noopener noreferrer">KnackLabs newsroom<ArrowUpRight aria-hidden="true" className="size-4" /></a>
                <a className="text-link inline-flex items-center gap-1.5" href={KNACKLABS.playbook} target="_blank" rel="noopener noreferrer">The FDE Playbook<ArrowUpRight aria-hidden="true" className="size-4" /></a>
              </p>
            </div>
            <div>
              <h4 className="text-[0.95rem] text-muted">Company recognition and partnerships</h4>
              <ul className="mt-3 border-t border-line">
                {KNACKLABS.recognition.map((r, i) => (
                  <li key={r.title} className="flex items-start gap-4 border-b border-line py-4">
                    <Award aria-hidden="true" strokeWidth={1.5} className={`mt-0.5 size-6 shrink-0 ${i === 0 ? "text-accent" : "text-muted"}`} />
                    <div><p className={i === 0 ? "text-lg font-semibold" : "font-semibold"}>{r.title}</p><p className="text-[0.92rem] text-muted">{r.by}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
