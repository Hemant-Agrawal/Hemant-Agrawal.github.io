import { FileText, Mail, MessageCircle, Phone } from "lucide-react";
import { PROFILE } from "@/lib/content";
import { withBase } from "@/lib/withBase";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { SceneMount } from "@/components/three/SceneMount";
import { QuickContact } from "@/components/contact/QuickContact";

const CHANNELS = [
  { icon: Mail, label: "Email", href: `mailto:${PROFILE.email}` },
  { icon: LinkedInIcon, label: "LinkedIn", href: PROFILE.linkedin },
  { icon: GitHubIcon, label: "GitHub", href: PROFILE.github },
  { icon: MessageCircle, label: "WhatsApp", href: PROFILE.whatsapp },
  { icon: Phone, label: "Phone", href: `tel:${PROFILE.phone}` },
  { icon: FileText, label: "Resume", href: withBase(PROFILE.resume) },
];

export function Contact({ as }: { as?: "h1" | "h2" }) {
  return (
    <section id="contact" className="section-y relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 [mask-image:linear-gradient(transparent,#000_22rem)]" style={{ background: "radial-gradient(50% 40% at 78% 22%, color-mix(in srgb,var(--color-sapphire) 20%,transparent), transparent 70%), radial-gradient(60% 40% at 10% 100%, color-mix(in srgb,var(--color-warm) 16%,transparent), transparent 70%)" }} />
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <SectionHeading as={as} title="Tell me what to fix." />
          <p className="mt-4 max-w-[46ch] text-lg text-soft">{PROFILE.availability}. Leave your email and I will reach out, usually within 48 hours.</p>
          <div className="glass mt-8 rounded-[26px] p-5 sm:p-7"><QuickContact source="Contact section - form" /></div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {CHANNELS.map((c) => (
              <li key={c.label}>
                <a href={c.href} {...(c.href.startsWith("http") || c.label === "Resume" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line px-4 text-[0.92rem] font-semibold text-soft transition-colors hover:border-accent/60 hover:text-text">
                  <c.icon aria-hidden="true" className="size-4 text-accent" />{c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <SceneMount scene="contact" className="relative mx-auto hidden aspect-square w-full max-w-[28rem] lg:block" />
      </div>
    </section>
  );
}
