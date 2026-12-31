"use client";
import { useRef } from "react";
import { motion, useScroll } from "motion/react";

const steps = [
  { t: "Choose", d: "Pick a piece from the shop, or bring us a picture, a sketch or an occasion." },
  { t: "Measure", d: "Send your measurements with our tape guide, or come to the studio and we'll take them." },
  { t: "Cut and stitch", d: "Your pattern is drawn, cut and sewn for you alone. Hand embroidery happens here too." },
  { t: "Fit", d: "Try it on. If something needs a tuck or a let-out, it goes back to the table." },
];
/** The thread sews itself through the steps as you scroll. */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  return (
    <ol ref={ref} className="relative space-y-12 pl-14 md:pl-20">
      <svg viewBox="0 0 40 400" preserveAspectRatio="none" className="absolute inset-y-0 left-0 h-full w-10" aria-hidden>
        <path d="M20 0C44 40 -4 70 20 110S44 180 20 220S-4 290 20 330S30 380 20 400" fill="none" stroke="var(--color-line)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <motion.path style={{ pathLength: scrollYProgress }} d="M20 0C44 40 -4 70 20 110S44 180 20 220S-4 290 20 330S30 380 20 400" fill="none" stroke="var(--color-plum)" strokeWidth="2.5" />
      </svg>
      {steps.map((s) => (
        <li key={s.t}><h3 className="text-3xl">{s.t}</h3><p className="mt-1.5 max-w-md text-lg text-smoke">{s.d}</p></li>
      ))}
    </ol>
  );
}
