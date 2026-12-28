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
        <ul className="mt-8 grid gap-3 sm:mt-10 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => {
            const Icon = ICONS[s.id];
            return (
              <li key={s.id} className="flex">
                <ContactButton source={`What do you need card - ${s.title}`} topic={s.title} className="card-link glass flex w-full items-center gap-4 rounded-[22px] p-5 text-left sm:flex-col sm:items-start sm:gap-0 sm:p-6">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 shrink-0 text-accent" />
                  <span className="block sm:mt-5 font-display text-xl font-semibold tracking-tight">{s.title}</span>
                  <span className="mt-2 hidden text-[0.97rem] sm:block text-muted">{s.body}</span>
                  <span className="ml-auto inline-flex items-center gap-2 font-semibold sm:ml-0 sm:mt-auto sm:pt-5"><span className="hidden sm:inline">Start here</span><ArrowRight aria-hidden="true" className="size-4" /></span>
                </ContactButton>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
