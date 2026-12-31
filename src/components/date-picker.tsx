"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

const day = (y: number, m: number, d: number) => new Date(y, m, d);
const same = (a: Date | null, b: Date) => a?.toDateString() === b.toDateString();
const show = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" });

/** Calendar in the site's own style. Past days can't be picked; arrow keys move between days. */
export function DatePicker({ name, label, error, onPick }: { name: string; label: string; error?: string; onPick?: () => void }) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<Date | null>(null);
  const [today, setToday] = useState(() => day(2026, 0, 1)); // set for real when the calendar opens
  const [focus, setFocus] = useState(today);

  const y = focus.getFullYear(), m = focus.getMonth();
  const lead = (day(y, m, 1).getDay() + 6) % 7; // weeks start on Monday
  const days = Array.from({ length: day(y, m + 1, 0).getDate() }, (_, i) => day(y, m, i + 1));
  const atStart = y === today.getFullYear() && m === today.getMonth();

  const toggle = () => {
    if (open) return setOpen(false);
    const n = new Date(), t = day(n.getFullYear(), n.getMonth(), n.getDate());
    setToday(t); setFocus(value ?? t); setOpen(true);
  };
  const close = () => { setOpen(false); trigger.current?.focus(); };
  const go = (d: Date) => setFocus(d < today ? today : d);
  const month = (by: number) => go(day(y, m + by, Math.min(focus.getDate(), day(y, m + by + 1, 0).getDate())));
  const pick = (d: Date) => { setValue(d); onPick?.(); close(); };

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    grid.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus({ preventScroll: true });
    box.current?.querySelector("[role=dialog]")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const keys = (e: React.KeyboardEvent) => {
    const by: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (by[e.key]) go(day(y, m, focus.getDate() + by[e.key]));
    else if (e.key === "PageUp") month(-1);
    else if (e.key === "PageDown") month(1);
    else return;
    e.preventDefault();
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus());
  };
  const arrow = "grid size-11 place-items-center transition-colors hover:bg-petal/50 disabled:opacity-25 disabled:hover:bg-transparent";

  return (
    <div ref={box} className="relative grid content-start gap-1.5" onKeyDown={(e) => { if (open && e.key === "Escape") { e.stopPropagation(); close(); } }}>
      <span id={`${id}-l`}>{label}</span>
      <button ref={trigger} type="button" id={`${id}-b`} onClick={toggle} aria-haspopup="dialog" aria-expanded={open} aria-labelledby={`${id}-l ${id}-b`} aria-describedby={error ? `${id}-e` : undefined}
        className={`field flex items-center justify-between gap-3 text-left ${open ? "border-ink" : ""} ${error ? "border-[#b3261e]" : ""}`}>
        <span className={value ? "" : "text-smoke"}>{value ? show(value) : "Choose a day"}</span>
        <CalendarDays size={19} strokeWidth={1.6} className="shrink-0 text-plum" />
      </button>
      <input type="hidden" name={name} value={value ? show(value) : ""} />
      {error && <p id={`${id}-e`} role="alert" className="text-[0.95rem] text-[#b3261e]">{error}</p>}
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-label={label} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full right-0 left-0 z-20 mt-2 min-w-72 scroll-mb-6 border border-ink bg-white p-4 shadow-[0_24px_50px_-20px_rgb(18_16_17/0.45)]">
            <div className="flex items-center justify-between">
              <button type="button" className={arrow} onClick={() => month(-1)} disabled={atStart} aria-label="Previous month"><ChevronLeft size={20} strokeWidth={1.6} /></button>
              <p className="font-display text-xl" aria-live="polite">{focus.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</p>
              <button type="button" className={arrow} onClick={() => month(1)} aria-label="Next month"><ChevronRight size={20} strokeWidth={1.6} /></button>
            </div>
            <div className="stitch my-3 text-rose" />
            <div className="grid grid-cols-7 text-center text-sm text-smoke" aria-hidden>{["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span key={d} className="py-1.5">{d}</span>)}</div>
            <div ref={grid} className="grid grid-cols-7" onKeyDown={keys}>
              {days.map((d, i) => {
                const on = same(value, d);
                return (
                  <button key={i} type="button" disabled={d < today} tabIndex={same(focus, d) ? 0 : -1} aria-pressed={on} aria-label={show(d)} onClick={() => pick(d)} style={i === 0 ? { gridColumnStart: lead + 1 } : undefined}
                    className={`relative grid h-11 place-items-center tabular-nums transition-colors disabled:text-smoke/40 ${on ? "bg-ink text-white" : "enabled:hover:bg-petal/60"}`}>
                    {d.getDate()}
                    {same(today, d) && <span className="absolute bottom-1.5 h-0.5 w-4 bg-rose" aria-hidden />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
