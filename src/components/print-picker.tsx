"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { inCategory } from "@/lib/products";
import { asset, inr } from "@/lib/brand";

export function PrintPicker() {
  const prints = inCategory("florals");
  const [i, setI] = useState(0);
  const p = prints[i];
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <section className="overflow-hidden bg-petal">
      <div className="wrap grid items-center gap-10 py-16 md:grid-cols-[1fr_1.15fr] md:gap-16 md:py-24">
        <div className="md:order-2">
          <div className="relative grid grid-cols-[1.25fr_1fr] items-end gap-4">
            {[p.shots[0], p.shots[1]].map((s, k) => (
              <div key={k} className={`relative overflow-hidden bg-rose ${k ? "mb-10 aspect-3/4" : "aspect-4/5"}`}>
                <AnimatePresence initial={false}>
                  <motion.div key={s.src} className="absolute inset-0" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0.99 }} transition={{ duration: 0.9, delay: k * 0.12, ease }}>
                    <Image src={s.src} alt={k ? `${p.name}, worn` : p.name} fill sizes="(min-width:768px) 32vw, 55vw" className="object-cover" style={{ objectPosition: s.pos }} />
                  </motion.div>
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-[clamp(2.4rem,5vw,4.4rem)] leading-none">Pick your print</h2>
          <p className="mt-4 max-w-md text-lg">Four cloths, unrolled. Choose one and see it made up.</p>
          <div className="mt-8 flex h-44 gap-1.5 md:h-60" role="group" aria-label="Prints">
            {prints.map((x, k) => (
              <button key={x.slug} aria-pressed={k === i} aria-label={x.name} onClick={() => setI(k)}
                className={`relative min-w-0 overflow-hidden transition-[flex-grow] duration-700 ease-cloth ${k === i ? "grow-3" : "grow"} basis-0`}
                style={{ backgroundImage: `url(${asset(x.shots[0].src)})`, backgroundSize: "auto 340%", backgroundPosition: "50% 58%" }} />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4" aria-live="polite">
            <div><h3 className="text-2xl">{p.name}</h3><p>{p.line}</p></div>
            <Link href={`/product/${p.slug}`} className="btn btn-ink">See it, {inr(p.price)}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
