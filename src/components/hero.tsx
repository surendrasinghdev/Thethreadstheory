"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
export function Hero() {
  const lines = ["Tailored to", "perfection.", "Designed for", "distinction."];
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink text-white">
      {/* the client's own hand embroidery, from the Sher tuxedo sleeve */}
      <motion.div className="absolute inset-x-0 top-0 -z-10 h-[62svh] overflow-hidden md:inset-y-0 md:left-auto md:right-0 md:h-auto md:w-[62%]" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2.4, ease }}>
        <Image src="/images/lion.jpg" alt="Lion's head hand-embroidered in gold thread on black cloth" fill preload sizes="(min-width:768px) 62vw, 100vw" className="object-cover object-[50%_40%]" />
        <div className="glint absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-transparent via-[#ffe7b0]/25 to-transparent mix-blend-screen" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/10 to-transparent md:bg-linear-to-r md:from-ink md:via-ink/0 md:to-transparent" />
        <div className="absolute inset-0 hidden bg-linear-to-t from-ink via-transparent to-ink/40 md:block" />
      </motion.div>

      <svg viewBox="0 0 1400 700" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 -z-10 hidden size-full lg:block" aria-hidden>
        <motion.path d="M-20 664C150 692 360 694 520 652C640 618 690 540 640 515C590 496 556 560 624 602C720 656 830 560 910 420C960 346 1010 330 1050 352" fill="none" stroke="var(--color-rose)" strokeWidth="2.2" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3.4, delay: 0.6, ease: "easeInOut" }} />
      </svg>

      <div className="wrap flex min-h-[calc(100svh-4.5rem)] flex-col justify-end pb-10 md:min-h-[min(46rem,calc(100svh-5rem))] md:justify-center md:py-16">
        <h1 className="text-[clamp(2.9rem,7vw,6.4rem)] leading-[0.98]">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}>{l}</motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.9, ease }}>
          <p className="mt-6 max-w-md text-lg text-white/80">A heritage tailoring studio in Noida, with forty years of mastery behind every stitch.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-rose">Shop the collection</Link>
            <Link href="/bespoke" className="btn btn-line">Book a fitting</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
