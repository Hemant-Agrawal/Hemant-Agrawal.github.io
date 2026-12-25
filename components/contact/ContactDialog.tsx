"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Modal } from "@/components/Modal";
import { QuickContact } from "./QuickContact";

const EVENT = "contact:open";

/** Opens the contact form from anywhere, optionally with a topic already chosen. */
export function ContactButton({ topic, className = "btn btn-primary", children }: { topic?: string; className?: string; children: ReactNode }) {
  return <button type="button" aria-haspopup="dialog" className={className} onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: topic }))}>{children}</button>;
}

/** Mounted once in the layout. */
export function ContactDialog() {
  const [state, setState] = useState<{ topic?: string } | null>(null);
  useEffect(() => {
    const open = (e: Event) => setState({ topic: (e as CustomEvent<string | undefined>).detail ?? undefined });
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);
  return (
    <Modal open={!!state} onClose={() => setState(null)} title="Leave your email. I will reach out.">
      <div className="mt-6"><QuickContact topic={state?.topic} autoFocus /></div>
    </Modal>
  );
}
