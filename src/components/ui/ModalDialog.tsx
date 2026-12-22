"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Wrapper over native <dialog>: focus trap, Esc, inert background and focus return come from the platform. */
export function ModalDialog({ open, onClose, label, className = "", variant = "modal", children }: {
  open: boolean; onClose: () => void; label: string; className?: string; variant?: "modal" | "drawer"; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref} aria-label={label} className={`sheet ${variant} ${className}`}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      {open ? children : null}
    </dialog>
  );
}
