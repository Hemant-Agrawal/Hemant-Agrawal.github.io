import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUILDING, PROJECTS } from "@/lib/content";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { Live } from "@/components/motion/Live";
import { Flow } from "./ProjectVisual";

const find = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;
const lead = find("whatsapp-patient-onboarding");
const SIDE = [
  { project: find("whoami-mcp"), result: "Published on npm. Works with Claude, Cursor and VS Code." },
  { project: find("finance-tracker"), result: "40% less manual tracking. Live with public source." },
];
const DEEPER = [
  { href: "/projects", label: "All projects" },
  { href: "/ai-lab", label: "How I design agents" },
  { href: "/homelab", label: "My homelab" },
];

export function HomeWork() {
  return (
    <section id="work" className="section-home">
      <div className="wrap">
        <SectionHeading title="Work that saves people time" className="heading-home" />
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <Link href={`/projects/${lead.slug}`} className="card-link glass grid gap-7 rounded-[26px] p-6 sm:p-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-display text-[clamp(3rem,6vw,4.6rem)] font-semibold leading-none tracking-[-0.05em] text-accent">50%</p>
              <p className="mt-2 text-lg">less time maintaining patient records</p>
              <h3 className="mt-7 text-2xl">{lead.title}</h3>
              <p className="mt-2 text-muted">For Dt. Sweta Agrawal. Patients share their details on WhatsApp, and each diet plan starts from complete information.</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold">See how it works<ArrowRight aria-hidden="true" className="size-4" /></span>
            </div>
            <Live className="hidden md:block"><Flow project={lead} brief /></Live>
          </Link>
          <div className="grid gap-5">
            {SIDE.map(({ project: p, result }) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="card-link glass flex flex-col rounded-[26px] p-6 sm:p-7">
                <h3 className="text-2xl">{p.title}</h3>
                <p className="mt-2 text-soft">{p.headline}</p>
                <p className="mt-2 text-muted">{result}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-4 font-semibold">Case study<ArrowRight aria-hidden="true" className="size-4" /></span>
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <p className="max-w-[58ch] text-muted"><span className="font-semibold text-gold">Building now:</span> {BUILDING.map((b) => b.title).join(" and ").toLowerCase()}.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">{DEEPER.map((d) => <li key={d.href}><Link href={d.href} className="text-link inline-flex min-h-11 items-center">{d.label}</Link></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
