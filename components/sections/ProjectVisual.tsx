"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/lib/content";
import { useIsoLayoutEffect } from "@/lib/hooks";
import { withBase } from "@/lib/withBase";
import { Live } from "@/components/motion/Live";

const BACKDROP =
  "[background:radial-gradient(80%_90%_at_20%_10%,color-mix(in_srgb,var(--color-sapphire)_42%,transparent),transparent_70%),radial-gradient(80%_80%_at_95%_95%,color-mix(in_srgb,var(--color-warm)_45%,transparent),transparent_70%),var(--color-raised)]";

/** A screenshot where a public interface exists, otherwise the real data path drawn as a diagram. */
export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    if (priority || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { clipPath: "inset(0% 0% 100% 0% round 14px)", duration: 1.1, ease: "power3.inOut", scrollTrigger: { trigger: ref.current!.parentElement, start: "top 80%", once: true } });
      const img = ref.current!.querySelector("img");
      if (img) gsap.from(img, { scale: 1.15, duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: ref.current!.parentElement, start: "top 80%", once: true } });
    });
    return () => ctx.revert();
  }, [priority]);

  return (
    <div className="h-full">
      <div ref={ref} className="h-full overflow-hidden rounded-[14px]" style={{ clipPath: "inset(0% 0% 0% 0% round 14px)" }}>
        {project.image ? (
          <Live className={`flex h-full flex-col justify-center gap-7 p-4 sm:p-7 ${BACKDROP}`}>
            <span className="block overflow-hidden rounded-xl border border-text/15 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBase(project.image.src)} alt={project.image.alt} width={1280} height={800} loading={priority ? "eager" : "lazy"} decoding="async" className="h-auto w-full" />
            </span>
            {!priority && <Flow project={project} />}
          </Live>
        ) : (
          <Live className={`flex h-full min-h-80 flex-col justify-center p-6 sm:p-10 ${BACKDROP}`}>
            <Flow project={project} />
          </Live>
        )}
      </div>
    </div>
  );
}

/** `brief` leaves out the notes, for small cards. */
export function Flow({ project, brief = false }: { project: Project; brief?: boolean }) {
  return (
    <ol aria-label={`How data moves through ${project.title}`} className="mx-auto w-full max-w-md">
      {project.flow.map((f, i) => (
        <li key={f.name}>
          {i > 0 && <span aria-hidden="true" className="wire wire-y ml-8 block h-5 w-0.5" style={{ "--d": `${i * 0.35}s` } as React.CSSProperties} />}
          <div className="flex flex-wrap items-baseline justify-between gap-x-5 rounded-xl border border-text/15 bg-ink/65 px-5 py-3">
            <span className="font-semibold">{f.name}</span>
            {!brief && <span className="text-[0.88rem] text-soft">{f.note}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
