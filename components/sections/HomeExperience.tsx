import Link from "next/link";
import { Medal } from "lucide-react";
import { CERTIFICATE, PROFILE } from "@/lib/content";
import { withBase } from "@/lib/withBase";
import { YearsCount } from "@/components/YearsCount";
import { SectionHeading } from "@/components/motion/SectionHeading";

const JOBS = [
  { when: "2023 to now", org: "KnackLabs (formerly CAW Studios)", note: "Joined as SDE 2. Now SDE 3: I own modules end to end, mentor engineers and work directly with the people who use what I build.", award: "Emerging Leader, Q2 2026" },
  { when: "2022 to 2023", org: "Fixcraft", note: "Moved three React apps to Next.js and took a React Native app to its app store release.", award: "Individual Contributor of the Month, July 2022" },
  { when: "2020 to 2022", org: "Innostax", note: "Started as an associate engineer. Built dashboards that helped onboard four enterprise clients." },
];

export function HomeExperience() {
  return (
    <section id="journey" className="section-home">
      <div className="wrap grid gap-x-16 gap-y-9 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading title="From associate engineer to SDE 3" className="heading-home [&_h2]:max-w-[14ch]" />
          <p className="mt-4 max-w-[40ch] text-muted"><YearsCount /> years at three companies. MCA from Chandigarh University. Certificate: {CERTIFICATE.title}.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/experience" className="btn btn-ghost">Full experience</Link>
            <a href={withBase(PROFILE.resume)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View resume</a>
          </div>
        </div>
        <ol className="border-t border-line">
          {JOBS.map((j) => (
            <li key={j.org} className="grid gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[8rem_1fr]">
              <span className="text-muted">{j.when}</span>
              <div><h3 className="text-xl">{j.org}</h3><p className="mt-1 text-muted">{j.note}</p>
                {j.award && <p className="mt-2.5 flex items-center gap-2 font-semibold text-gold"><Medal aria-hidden="true" strokeWidth={1.7} className="size-5 shrink-0" />{j.award}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
