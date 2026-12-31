"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ZoomIn, ZoomOut } from "lucide-react";

const SCALE = 2.6;
/** Mouse: hover to look closely at the cloth. Touch: tap to zoom, drag to move, tap again to leave. */
export function ZoomImage({ src, pos, alt, preload }: { src: string; pos?: string; alt: string; preload?: boolean }) {
  const [on, setOn] = useState(false);
  const [at, setAt] = useState({ x: 50, y: 50 });
  const drag = useRef<{ x: number; y: number; ax: number; ay: number; moved: boolean } | null>(null);
  const clamp = (n: number) => Math.min(100, Math.max(0, n));

  const follow = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    setAt({ x: clamp(((e.clientX - r.left) / r.width) * 100), y: clamp(((e.clientY - r.top) / r.height) * 100) });
  };
  return (
    <button type="button" aria-pressed={on} aria-label={`${on ? "Zoom out of" : "Zoom in on"} ${alt}`}
      className={`absolute inset-0 size-full overflow-hidden ${on ? "cursor-zoom-out touch-none" : "cursor-zoom-in"}`}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") { follow(e); setOn(true); } }}
      onPointerLeave={(e) => { drag.current = null; if (e.pointerType === "mouse") setOn(false); }}
      onPointerDown={(e) => { if (e.pointerType !== "mouse") drag.current = { x: e.clientX, y: e.clientY, ax: at.x, ay: at.y, moved: false }; }}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") return follow(e);
        const d = drag.current;
        if (!on || !d) return;
        const r = e.currentTarget.getBoundingClientRect();
        const dx = e.clientX - d.x, dy = e.clientY - d.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) d.moved = true;
        const f = 100 / (SCALE - 1);
        setAt({ x: clamp(d.ax - (dx / r.width) * f), y: clamp(d.ay - (dy / r.height) * f) });
      }}
      onClick={(e) => {
        if (drag.current?.moved) return;
        const r = e.currentTarget.getBoundingClientRect();
        // a tap zooms where it landed; the keyboard (detail 0) zooms the middle
        if (!on) setAt(e.detail ? { x: clamp(((e.clientX - r.left) / r.width) * 100), y: clamp(((e.clientY - r.top) / r.height) * 100) } : { x: 50, y: 45 });
        setOn(!on);
      }}>
      <span className="absolute inset-0 block transition-transform duration-300 ease-out" style={{ transform: on ? `scale(${SCALE})` : "none", transformOrigin: `${at.x}% ${at.y}%` }}>
        <Image src={src} alt={alt} fill preload={preload} quality={90} sizes="(min-width:1024px) 100vw, 200vw" className="object-cover" style={{ objectPosition: pos }} draggable={false} />
      </span>
      <span className={`pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 px-3 py-2 text-sm text-ink transition-opacity duration-300 ${on ? "opacity-0 pointer-coarse:opacity-100" : ""}`} aria-hidden>
        {on ? <ZoomOut size={16} strokeWidth={1.6} /> : <ZoomIn size={16} strokeWidth={1.6} />}
        {on ? "Tap to close" : <><span className="pointer-coarse:hidden">Hover to see the cloth</span><span className="hidden pointer-coarse:inline">Tap to see the cloth</span></>}
      </span>
    </button>
  );
}
