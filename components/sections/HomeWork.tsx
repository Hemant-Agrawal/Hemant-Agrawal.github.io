import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/content";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { Live } from "@/components/motion/Live";
import { InProgress } from "./InProgress";
import { Flow } from "./ProjectVisual";

const find = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;
const lead = find("travel-back-office-assistant");
/** The same flow as the case study, without tool names. */
const PLAIN_FLOW = ["Staff ask in plain words", "Assistant works out the details", "It uses the back office tools", "The long form is filled in"].map((name) => ({ name, note: "" }));
const SIDE = [
  { project: find("whatsapp-patient-onboarding"), result: "Built with n8n for Dt. Sweta Agrawal, a dietitian and my cousin. Answers land in one record, so nobody copies them by hand." },
  { project: find("riche-butler"), result: "Claude can help with the records, and bigger changes wait for your approval. Open source, with full documentation." },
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
              <h3 className="text-[clamp(1.7rem,2.7vw,2.3rem)] !leading-[1.12]">Staff ask in a chat. The long forms fill themselves in.</h3>
              <p className="mt-4 text-soft">A KnackLabs client project for a travel company. I started this AI assistant inside the back office its booking staff already use, and took it forward with teammates. The same work now goes faster and more precisely.</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold">See how it works<ArrowRight aria-hidden="true" className="size-4" /></span>
            </div>
            <Live className="hidden md:block"><Flow project={{ ...lead, flow: PLAIN_FLOW }} brief /></Live>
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
        <h3 className="mb-6 mt-14 text-[clamp(1.5rem,2.4vw,2rem)]">On my desk right now</h3>
        <InProgress as="h4" />
        <div className="mt-7">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">{DEEPER.map((d) => <li key={d.href}><Link href={d.href} className="text-link inline-flex min-h-11 items-center">{d.label}</Link></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
