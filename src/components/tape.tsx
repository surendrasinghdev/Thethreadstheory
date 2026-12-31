"use client";
import { Minus, Plus } from "lucide-react";

const PX = 56; // one inch on screen
/** A tailor's tape you drag. Underneath it is a plain range input, so keyboard and screen readers work. */
export function Tape({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  const inches = Array.from({ length: max - min + 5 }, (_, i) => min - 2 + i);
  const step = (d: number) => onChange(Math.min(max, Math.max(min, value + d)));
  const btn = "grid size-12 shrink-0 place-items-center border border-line bg-white text-ink hover:border-ink";
  return (
    <div className="flex items-center gap-3">
      <button type="button" className={btn} onClick={() => step(-0.5)} aria-label={`${label}, half an inch less`}><Minus size={17} /></button>
      <div className="relative h-20 min-w-0 flex-1 overflow-hidden bg-[#efd9a0] text-ink shadow-[inset_0_0_30px_rgb(120_80_10/0.25)] focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-plum">
        <div className="absolute inset-y-0 left-1/2 transition-transform duration-200 ease-out" style={{ transform: `translateX(${-(value - min + 2) * PX}px)` }} aria-hidden>
          <svg width={inches.length * PX} height="80" className="block overflow-visible">
            {inches.map((n, i) => (
              <g key={n} transform={`translate(${i * PX} 0)`}>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((t) => <line key={t} x1={(t * PX) / 8} x2={(t * PX) / 8} y1="0" y2={t === 0 ? 30 : t === 4 ? 21 : t % 2 === 0 ? 14 : 9} stroke="#121011" strokeWidth={t === 0 ? 1.6 : 1} />)}
                <text y="56" textAnchor="middle" fontSize="21" fontWeight="600" fill={n % 6 === 0 ? "#a5283f" : "#121011"}>{n}</text>
              </g>
            ))}
          </svg>
        </div>
        <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-plum" aria-hidden />
        <input type="range" aria-label={`${label} in inches`} min={min} max={max} step={0.5} value={value} onChange={(e) => onChange(+e.target.value)} className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
      </div>
      <button type="button" className={btn} onClick={() => step(0.5)} aria-label={`${label}, half an inch more`}><Plus size={17} /></button>
    </div>
  );
}
