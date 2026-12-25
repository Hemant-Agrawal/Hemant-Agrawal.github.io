import Link from "next/link";
import { IDENTITY } from "@/lib/content";
import { ASK_CLAUDE } from "@/lib/aiLinks";
import { LogoMark } from "@/components/LogoMark";
import { YearsCount } from "@/components/YearsCount";
import { Magnetic } from "@/components/motion/Magnetic";
import { SceneMount } from "@/components/three/SceneMount";

const STATUS = [
  ["SYSTEM STATUS", "ONLINE"],
  ["AI AGENTS", "ACTIVE"],
  ["AUTOMATION", "RUNNING"],
  ["INTELLIGENCE", "EVOLVING"],
];

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section id="home" className="relative isolate flex flex-col overflow-hidden pt-16 lg:min-h-svh lg:justify-center lg:gap-9 lg:pb-10">
      <div aria-hidden="true" className="absolute inset-0 -z-20" style={{ background: "radial-gradient(70% 60% at 78% 45%, rgb(57 123 255 / 0.16), transparent 70%), radial-gradient(45% 50% at 95% 90%, rgb(137 92 255 / 0.16), transparent 70%)" }} />

      <div className="wrap pt-12 lg:pt-10">
        <div className="relative z-10 max-w-[40rem]">
          <h1 className="rise max-w-[8.6em] text-[clamp(2.55rem,4.9vw,4.4rem)]">
            Engineering the Future with AI, Code &amp; Automation.
          </h1>
          <p className="rise mt-7 max-w-[45ch] lg:max-w-[35ch] xl:max-w-[45ch] text-lg text-[#c3c8d3]" style={delay(0.12)}>
            I&apos;m Hemant Agrawal, an SDE 3 at KnackLabs with <YearsCount /> years of experience, working mostly as a forward deployed engineer. I stay close to the problem,
            then design, build and ship the AI agents, automations and products that solve it.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={delay(0.22)}>
            <Magnetic><Link href="/#work" className="btn btn-primary">See my work</Link></Magnetic>
            <Magnetic><Link href="/#contact" className="btn btn-ghost">Get in touch</Link></Magnetic>
            <Magnetic><a href={ASK_CLAUDE} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><LogoMark id="claude" className="size-5 text-[#e08a6c]" />Ask Claude about me</a></Magnetic>
          </div>
          <ul className="rise mt-9 flex max-w-[34rem] flex-wrap gap-2" style={delay(0.32)} aria-label="Professional identity">
            {IDENTITY.map((t) => <li key={t} className="chip">{t}</li>)}
          </ul>
        </div>
      </div>

      <SceneMount scene="hero" className="relative -z-10 -mt-4 h-[98vw] max-h-[34rem] w-full lg:absolute lg:inset-0 lg:mt-0 lg:h-full lg:max-h-none lg:[mask-image:linear-gradient(90deg,transparent_30%,#000_50%)]" />

      <div className="wrap relative z-10 pb-12 lg:pb-0">
        <figure className="glass rounded-2xl px-5 py-4 lg:w-fit">
          <dl className="grid grid-cols-2 gap-x-7 gap-y-3 font-mono text-[0.74rem] sm:grid-cols-4">
            {STATUS.map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted">{k}</dt>
                <dd className="mt-0.5 flex items-center gap-2 text-text">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-cyan shadow-[0_0_8px_var(--color-cyan)] [animation:breathe_2.4s_ease-in-out_infinite]" />
                  {v}
                </dd>
              </div>
            ))}
          </dl>
          <figcaption className="mt-3 text-[0.8rem] text-muted">Illustrative interface. Not connected to live systems.</figcaption>
        </figure>
      </div>
    </section>
  );
}
