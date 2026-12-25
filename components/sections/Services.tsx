import { ArrowRight, Bot, Handshake, LayoutTemplate, Workflow, type LucideIcon } from "lucide-react";
import { SERVICES } from "@/lib/content";
import { ContactButton } from "@/components/contact/ContactDialog";
import { SectionHeading } from "@/components/motion/SectionHeading";

const ICONS: Record<string, LucideIcon> = { agents: Bot, automation: Workflow, product: LayoutTemplate, hire: Handshake };

/** Each card opens the contact form with its topic already chosen. */
export function Services() {
  return (
    <section id="services" className="section-home">
      <div className="wrap">
        <SectionHeading title="What do you need?" className="heading-home" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => {
            const Icon = ICONS[s.id];
            return (
              <li key={s.id} className="flex">
                <ContactButton topic={s.title} className="card-link glass flex w-full flex-col items-start rounded-[22px] p-6 text-left">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 text-accent" />
                  <span className="mt-5 block font-display text-xl font-semibold tracking-tight">{s.title}</span>
                  <span className="mt-2 block text-[0.97rem] text-muted">{s.body}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold">Start here<ArrowRight aria-hidden="true" className="size-4" /></span>
                </ContactButton>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
