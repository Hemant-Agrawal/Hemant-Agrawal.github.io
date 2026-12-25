"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { getLenis } from "@/components/motion/SmoothScroll";

/** Native dialog: focus trap, Escape and backdrop click come with it. */
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!open || !d) return;
    d.showModal();
    d.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    getLenis()?.stop();
    return () => { d.close(); getLenis()?.start(); };
  }, [open]);

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby="modal-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className="modal"
    >
      {open && (
        <div className="p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <h2 id="modal-title" className="text-[clamp(1.6rem,4vw,2.1rem)]">{title}</h2>
            <button type="button" aria-label="Close" onClick={onClose} className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-text/[0.07] hover:text-text"><X className="size-5" /></button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
