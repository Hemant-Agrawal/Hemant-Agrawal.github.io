import { FileText, Mail, MessageCircle, Phone } from "lucide-react";
import { PROFILE } from "@/lib/content";
import { withBase } from "@/lib/withBase";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { Magnetic } from "@/components/motion/Magnetic";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { SceneMount } from "@/components/three/SceneMount";
import { ContactForm } from "@/app/contact/ContactForm";

const CHANNELS = [
  { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: LinkedInIcon, label: "LinkedIn", value: "in/hemant-ag", href: PROFILE.linkedin },
  { icon: GitHubIcon, label: "GitHub", value: "Hemant-Agrawal", href: PROFILE.github },
  { icon: MessageCircle, label: "WhatsApp", value: PROFILE.phoneLabel, href: PROFILE.whatsapp },
  { icon: Phone, label: "Phone", value: PROFILE.phoneLabel, href: `tel:${PROFILE.phone}` },
  { icon: FileText, label: "Resume", value: "PDF", href: withBase(PROFILE.resume) },
];

export function Contact({ as }: { as?: "h1" | "h2" }) {
  return (
    <section id="contact" className="section-y relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 [mask-image:linear-gradient(transparent,#000_22rem)]" style={{ background: "radial-gradient(50% 40% at 78% 22%, rgb(57 123 255 / 0.2), transparent 70%), radial-gradient(60% 40% at 10% 100%, rgb(137 92 255 / 0.16), transparent 70%)" }} />
      <div className="wrap">
        <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading as={as} title="Have a Complex Problem? Let's Engineer the Solution.">
              <p>I&apos;m always interested in building meaningful products, intelligent systems, and innovative AI-powered solutions.</p>
            </SectionHeading>
            <div className="mt-9"><Magnetic><a href="#message-form" className="btn btn-primary">Start a conversation</a></Magnetic></div>
          </div>
          <SceneMount scene="contact" className="relative mx-auto aspect-square w-full max-w-[21rem] lg:max-w-[30rem]" />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
          <ul className="self-start border-t border-line">
            {CHANNELS.map((c) => (
              <li key={c.label} className="border-b border-line">
                <a href={c.href} {...(c.href.startsWith("http") || c.label === "Resume" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 py-4">
                  <c.icon aria-hidden="true" className="size-5 shrink-0 text-cyan" />
                  <span className="w-[4.7rem] shrink-0 text-muted">{c.label}</span>
                  <span className="min-w-0 text-[0.96rem] font-medium [overflow-wrap:anywhere] group-hover:underline group-hover:decoration-cyan group-hover:underline-offset-4">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
