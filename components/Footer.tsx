import Link from "next/link";
import { PROFILE } from "@/lib/content";
import { withBase } from "@/lib/withBase";

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 pb-28 text-[0.94rem] text-muted sm:flex-row sm:items-center sm:justify-between sm:pb-10 sm:pr-28">
        <p>© 2026 Hemant Agrawal. I build intelligent systems that solve real-world problems.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          <a className="hover:text-text" href={`mailto:${PROFILE.email}`}>Email</a>
          <a className="hover:text-text" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="hover:text-text" href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="hover:text-text" href={withBase(PROFILE.resume)} target="_blank" rel="noopener noreferrer">Resume</a>
          <a className="hover:text-text" href={withBase("/llms.txt")} target="_blank" rel="noopener noreferrer">For AI assistants</a>
          <Link className="hover:text-text" href="/ai-lab">Agent lab</Link>
          <Link className="hover:text-text" href="/homelab">Homelab</Link>
        </nav>
      </div>
    </footer>
  );
}
