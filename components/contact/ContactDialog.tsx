"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Modal } from "@/components/Modal";
import { QuickContact } from "./QuickContact";

const EVENT = "contact:open";

/** Opens the contact form from anywhere, optionally with a topic already chosen. `source` names the button in the email. */
export function ContactButton({ source, topic, className = "btn btn-primary", children }: { source: string; topic?: string; className?: string; children: ReactNode }) {
  return <button type="button" aria-haspopup="dialog" className={className} onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: { source, topic } }))}>{children}</button>;
}

/** Mounted once in the layout. */
export function ContactDialog() {
  const [state, setState] = useState<{ source: string; topic?: string } | null>(null);
  useEffect(() => {
    const open = (e: Event) => setState((e as CustomEvent<{ source: string; topic?: string }>).detail);
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);
  return (
    <Modal open={!!state} onClose={() => setState(null)} title="Leave your email. I will reach out.">
      <div className="mt-6"><QuickContact source={state?.source ?? "Pop-up"} topic={state?.topic} autoFocus /></div>
    </Modal>
  );
}
