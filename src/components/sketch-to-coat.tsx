"use client";
import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

/** The studio's real design sketch, wiped away to show the finished coat. */
export function SketchToCoat() {
  const [x, setX] = useState(50);
  const sizes = "(min-width:768px) 50vw, 100vw";
  return (
    <div className="relative aspect-4/5 touch-pan-y overflow-hidden select-none focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-rose">
      <Image src="/images/coat-front.jpg" alt="The finished bandhgala with midnight sequin sash" fill sizes={sizes} className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
        <Image src="/images/sketch-front.jpg" alt="Pen sketch of the same coat with notes" fill sizes={sizes} className="object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-rose" style={{ left: `${x}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-13 -translate-1/2 place-items-center rounded-full bg-rose text-ink shadow-lg"><MoveHorizontal size={22} strokeWidth={1.6} /></span>
      </div>
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(+e.target.value)} aria-label="Slide between the sketch and the finished coat" className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  );
}
