import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", description: "This page does not exist." };

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <h1 className="h-section">This page doesn&apos;t exist.</h1>
      <p className="mt-5 text-lg text-muted">The link may be old, or the address may have a typo.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="btn btn-primary">Go home</Link><Link href="/projects" className="btn btn-ghost">See projects</Link></div>
    </div>
  );
}
