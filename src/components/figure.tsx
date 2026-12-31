"use client";
import { motion } from "motion/react";

const lines: Record<string, string> = {
  neck: "M133 52C140 66 160 66 167 52", shoulder: "M88 74L212 74", chest: "M96 132C125 142 175 142 204 132", waist: "M101 196C128 205 172 205 199 196",
  sleeve: "M86 80L50 222", length: "M150 60L150 262", hip: "M98 262C126 273 174 273 202 262", thigh: "M98 322C113 330 132 330 147 322", leg: "M88 205L88 470",
};
/** Working drawing of the garment, with the line you are measuring picked out in thread. */
export function Figure({ active, trousers, sleeves = true, className }: { active: string; trousers: boolean; sleeves?: boolean; className?: string }) {
  return (
    <svg viewBox={trousers ? "20 20 260 470" : "20 30 260 260"} className={className} role="img" aria-label={`Drawing showing where to measure the ${active}`}>
      <g fill="#fff" stroke="var(--color-ink)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        {trousers && <><path d="M100 252C97 330 98 400 104 474L142 474L150 306L158 474L196 474C202 400 203 330 200 252Z" /><path d="M150 262L150 306" fill="none" /></>}
        {sleeves && <><path d="M92 72C72 82 66 100 60 134L38 224L62 231L96 140Z" /><path d="M208 72C228 82 234 100 240 134L262 224L238 231L204 140Z" /><path d="M41 212L65 219M259 212L235 219" fill="none" /></>}
        <path d="M132 50C120 60 104 66 90 72C96 100 97 130 96 150C99 180 101 200 97 264C130 276 170 276 203 264C199 200 201 180 204 150C203 130 204 100 210 72C196 66 180 60 168 50C160 62 140 62 132 50Z" />
        <path d="M132 50C128 56 130 66 136 72L150 64L164 72C170 66 172 56 168 50M150 64L150 272" fill="none" />
        {[88, 118, 148, 178, 208, 238].map((y) => <circle key={y} cx="150" cy={y} r="2" fill="var(--color-ink)" />)}
      </g>
      <motion.path key={active} d={lines[active]} fill="none" stroke="var(--color-plum)" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: "easeInOut" }} />
    </svg>
  );
}
