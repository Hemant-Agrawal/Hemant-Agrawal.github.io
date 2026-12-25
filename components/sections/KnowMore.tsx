import Link from "next/link";
import { PROFILE } from "@/lib/content";

/** Leads from a home page section to its full page. */
export function KnowMore({ href, about }: { href: string; about: string }) {
  return <Link href={href} className="btn btn-ghost">Know more<span className="sr-only"> about {about}</span></Link>;
}

/** Closes every full page with a way to get in touch. */
export function ConnectCta() {
  return (
    <section className="wrap pb-24 pt-8">
      <div className="glass relative overflow-hidden rounded-[26px] px-6 py-12 sm:px-12 sm:py-16">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(60% 120% at 90% 10%, rgb(57 123 255 / 0.32), transparent 70%), radial-gradient(50% 110% at 60% 110%, rgb(137 92 255 / 0.26), transparent 70%)" }} />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="max-w-[18ch] text-[clamp(1.8rem,3.6vw,3rem)]">Working on a problem like this?</h2>
            <p className="mt-4 max-w-[48ch] text-lg text-[#c3c8d3]">Tell me what you are trying to solve. I will reply by email.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/#contact" className="btn btn-primary">Connect with me</Link>
            <a href={`mailto:${PROFILE.email}`} className="btn btn-ghost">Send an email</a>
          </div>
        </div>
      </div>
    </section>
  );
}
