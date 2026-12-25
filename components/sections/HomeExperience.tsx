import Link from "next/link";
import { CERTIFICATE, PROFILE } from "@/lib/content";
import { withBase } from "@/lib/withBase";
import { YearsCount } from "@/components/YearsCount";
import { SectionHeading } from "@/components/motion/SectionHeading";

const JOBS = [
  { when: "2023 to now", org: "KnackLabs (formerly CAW Studios)", note: "SDE 2, promoted to SDE 3. Emerging Leader, Q2 2026." },
  { when: "2022 to 2023", org: "Fixcraft", note: "Moved three React apps to Next.js. Individual Contributor of the Month." },
  { when: "2020 to 2022", org: "Innostax", note: "Built dashboards that helped onboard four enterprise clients." },
];

export function HomeExperience() {
  return (
    <section id="journey" className="section-home">
      <div className="wrap grid gap-x-16 gap-y-9 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading title="Promoted twice, recognised twice" className="heading-home [&_h2]:max-w-[12ch]" />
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
              <div><h3 className="text-xl">{j.org}</h3><p className="mt-1 text-muted">{j.note}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
