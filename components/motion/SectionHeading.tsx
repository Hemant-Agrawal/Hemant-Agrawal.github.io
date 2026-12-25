"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useIsoLayoutEffect } from "@/lib/hooks";

type Props = { title: string; children?: ReactNode; as?: "h1" | "h2"; className?: string };

/** Section title whose lines slide up from a mask the first time they are seen. */
export function SectionHeading({ title, children, as: Tag = "h2", className = "" }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const ctx = gsap.context(() => {
      SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        linesClass: "pb-[0.14em] -mb-[0.14em]",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 105,
            duration: 1,
            ease: "power4.out",
            stagger: 0.1,
            scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
          }),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className={className}>
      <Tag ref={ref} className="h-section max-w-[18ch]">{title}</Tag>
      {children && <div className="mt-6 max-w-[62ch] text-lg text-muted">{children}</div>}
    </div>
  );
}
