import { AiButton } from "@/components/AiButton";
import { QuickContact } from "@/components/contact/QuickContact";
import { YearsCount } from "@/components/YearsCount";
import { PROFILE } from "@/lib/content";
import { SceneMount } from "@/components/three/SceneMount";

const PROOF = [
  { value: <><YearsCount /> years</>, label: "shipping production software" },
  { value: "WhatsApp intake", label: "built for a dietitian's practice" },
  { value: "Emerging Leader", label: "at KnackLabs, Q2 2026" },
];

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section id="home" className="relative isolate flex flex-col overflow-hidden pt-16 lg:min-h-svh lg:justify-center lg:gap-9 lg:pb-10">
      <div aria-hidden="true" className="absolute inset-0 -z-20" style={{ background: "radial-gradient(70% 60% at 78% 45%, color-mix(in srgb,var(--color-sapphire) 16%,transparent), transparent 70%), radial-gradient(45% 50% at 95% 90%, color-mix(in srgb,var(--color-warm) 16%,transparent), transparent 70%)" }} />

      <div className="wrap pt-12 lg:pt-10">
        <div className="relative z-10 max-w-[40rem]">
          <h1 className="rise max-w-[9.6em] text-[clamp(2.55rem,4.9vw,4.4rem)]">
            AI agents and automation that take work off your team.
          </h1>
          <p className="rise mt-7 max-w-[45ch] lg:max-w-[35ch] xl:max-w-[45ch] text-lg text-soft" style={delay(0.12)}>
            I&apos;m Hemant Agrawal, SDE 3 and forward deployed engineer at KnackLabs. I sit with a team, find what slows it down and build what fixes it. <strong className="font-semibold text-text">{PROFILE.availability}.</strong>
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={delay(0.22)}>
            <div className="w-full max-w-[30rem] lg:max-w-[25rem] xl:max-w-[30rem]"><QuickContact source="Top of home page - form" compact /></div>
            <AiButton />
          </div>
        </div>
      </div>

      <SceneMount scene="hero" className="relative -z-10 -mt-4 h-[80vw] max-h-[30rem] w-full lg:absolute lg:inset-0 lg:mt-0 lg:h-full lg:max-h-none lg:[mask-image:linear-gradient(90deg,transparent_30%,#000_50%)]" />

      <div className="wrap relative z-10 pb-12 lg:pb-0">
        <dl className="rise grid gap-x-10 gap-y-4 border-t border-line pt-6 sm:grid-cols-3 lg:max-w-[44rem]" style={delay(0.32)}>
          {PROOF.map((p) => (
            <div key={p.label} className="flex flex-col-reverse justify-end">
              <dt className="text-[0.92rem] text-muted">{p.label}</dt>
              <dd className="font-display text-xl font-semibold tracking-tight">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
