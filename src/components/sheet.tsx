"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/** Side panel built on the native dialog, so focus trapping and Escape come free. */
export function Sheet({ open, onClose, title, kind = "", children }: { open: boolean; onClose: () => void; title: string; kind?: "" | "wide" | "top"; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={`sheet ${kind}`} aria-label={title} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 pt-4 pb-3 sm:px-7">
          <h2 className="text-2xl">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="-mr-3 grid size-11 place-items-center"><X size={22} strokeWidth={1.5} /></button>
        </div>
        <div className="stitch mx-5 text-rose sm:mx-7" />
        {children}
      </div>
    </dialog>
  );
}
