"use client";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { categories, inCategory, products } from "@/lib/products";
import { Select } from "./select";
import { ProductCard } from "./product-card";

const sorts = { featured: "Featured", low: "Price, low to high", high: "Price, high to low" };
export function Shop() {
  const c = useSearchParams().get("c") ?? "";
  const cat = categories.find((x) => x.id === c);
  const [sort, setSort] = useState<keyof typeof sorts>("featured");
  const list = cat ? inCategory(cat.id) : products;
  const shown = sort === "featured" ? list : [...list].sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
  const chip = (on: boolean) => `shrink-0 snap-start px-4 py-2.5 transition-colors ${on ? "bg-ink text-white" : "bg-white hover:bg-petal/50"}`;
  return (
    <div className="wrap pt-10 pb-24 md:pt-16">
      <h1 className="text-[clamp(2.6rem,6vw,5rem)] leading-none">{cat?.name ?? "The shop"}</h1>
      <p className="mt-4 max-w-xl text-lg text-smoke">{cat?.blurb ?? "Ready sizes when you want it simple, your own measurements when you want it right."}</p>
      <div className="mt-9 mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Categories" className="rail -mx-[clamp(1.1rem,4vw,3.5rem)] gap-2! scroll-px-[clamp(1.1rem,4vw,3.5rem)] px-[clamp(1.1rem,4vw,3.5rem)] lg:mx-0 lg:px-0">
          <Link href="/shop" scroll={false} aria-current={!cat ? "page" : undefined} className={chip(!cat)}>All</Link>
          {categories.map((x) => <Link key={x.id} href={`/shop?c=${x.id}`} scroll={false} aria-current={cat?.id === x.id ? "page" : undefined} className={chip(cat?.id === x.id)}>{x.name}</Link>)}
        </nav>
        <div className="flex items-center justify-between gap-5">
          <p className="text-smoke" aria-live="polite">{shown.length} {shown.length === 1 ? "piece" : "pieces"}</p>
          <Select inset="right-1" aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value as keyof typeof sorts)} className="min-h-11 border-b border-ink bg-transparent pr-8">
            {Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6 lg:gap-y-14">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
              <ProductCard product={p} sizes="(min-width:768px) 33vw, 50vw" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
