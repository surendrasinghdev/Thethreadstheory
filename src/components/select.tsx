import { ChevronDown } from "lucide-react";

/** Native select with our own arrow, so it sits at the same inset in every browser. */
export function Select({ className = "", inset = "right-4", children, ...rest }: React.SelectHTMLAttributes<HTMLSelectElement> & { inset?: string }) {
  return (
    <span className="relative block">
      <select className={`appearance-none ${className}`} {...rest}>{children}</select>
      <ChevronDown size={18} strokeWidth={1.6} className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${inset}`} aria-hidden />
    </span>
  );
}
