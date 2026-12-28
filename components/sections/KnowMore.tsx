import Link from "next/link";
import { AiButton } from "@/components/AiButton";
import { ContactButton } from "@/components/contact/ContactDialog";

/** Leads from a home page section to its full page. */
export function KnowMore({ href, about }: { href: string; about: string }) {
  return <Link href={href} className="btn btn-ghost">Know more<span className="sr-only"> about {about}</span></Link>;
}

/** Closes every full page with a way to get in touch. */
export function ConnectCta() {
  return (
    <section className="wrap pb-24 pt-8">
      <div className="glass relative overflow-hidden rounded-[26px] px-6 py-12 sm:px-12 sm:py-16">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(60% 120% at 90% 10%, color-mix(in srgb,var(--color-sapphire) 32%,transparent), transparent 70%), radial-gradient(50% 110% at 60% 110%, color-mix(in srgb,var(--color-warm) 26%,transparent), transparent 70%)" }} />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="max-w-[18ch] text-[clamp(1.8rem,3.6vw,3rem)]">Working on a problem like this?</h2>
            <p className="mt-4 max-w-[48ch] text-lg text-soft">Leave your email and I will reach out. It takes ten seconds.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ContactButton source="Bottom of page - Get in touch">Get in touch</ContactButton>
            <AiButton />
          </div>
        </div>
      </div>
    </section>
  );
}
