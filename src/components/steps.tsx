import { Check } from "lucide-react";

/** Cart, details, done: where you are in the order. */
export function Steps({ at }: { at: 0 | 1 | 2 }) {
  return (
    <ol className="mb-8 flex items-center gap-2 sm:gap-3 md:mb-12" aria-label="Order steps">
      {["Cart", "Details", "Done"].map((s, i) => (
        <li key={s} aria-current={i === at ? "step" : undefined} className="flex items-center gap-2 sm:gap-3">
          {i > 0 && <span className={`stitch w-4 sm:w-16 ${i <= at ? "text-plum" : "text-line"}`} />}
          <span className={`grid size-8 place-items-center rounded-full text-sm font-medium ${i < at || at === 2 ? "bg-plum text-white" : i === at ? "bg-ink text-white" : "bg-line text-smoke"}`}>{i < at || at === 2 ? <Check size={16} /> : i + 1}</span>
          <span className={i === at ? "font-medium" : "text-smoke"}>{s}</span>
        </li>
      ))}
    </ol>
  );
}
