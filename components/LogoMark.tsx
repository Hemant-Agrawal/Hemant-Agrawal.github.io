import { LOGOS } from "@/lib/logos";

/** One technology mark from lib/logos.ts, drawn in the current text colour. */
export function LogoMark({ id, className = "size-5" }: { id: string; className?: string }) {
  const logo = LOGOS.find((l) => l.id === id);
  return logo ? <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true" className={className}><path d={logo.d} /></svg> : null;
}
