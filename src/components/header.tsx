"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { actions, cartCount, useStore } from "@/lib/store";
import { categories, products } from "@/lib/products";
import { brand, inr } from "@/lib/brand";
import { Mark, Wordmark } from "./logo";
import { Sheet } from "./sheet";

const nav = [
  { href: "/shop", name: "Shop" },
  { href: "/shop?c=designer", name: "Designer" },
  { href: "/shop?c=linen", name: "Linen" },
  { href: "/shop?c=florals", name: "Florals" },
];
const more = [{ href: "/bespoke", name: "Bespoke" }, { href: "/studio", name: "Our studio" }];

export function Header() {
  const { cart, wish } = useStore();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const n = cartCount(cart);
  const term = q.trim().toLowerCase();
  const hits = (term ? products.filter((p) => `${p.name} ${p.category} ${p.colour.name} ${p.cloth}`.toLowerCase().includes(term)) : products.filter((p) => ["sher-tuxedo", "hibiscus-shirt", "chambray-linen-shirt", "blush-linen-suit"].includes(p.slug))).slice(0, 8);
  const closeSearch = () => { setSearch(false); setQ(""); };
  const icon = "relative grid size-11 place-items-center transition-colors hover:text-rose";

  return (
    <>
      <header className="on-dark sticky top-0 z-40 bg-ink text-white">
        <div className="wrap grid h-18 grid-cols-[1fr_auto_1fr] items-center lg:h-20">
          <div className="flex items-center">
            <button onClick={() => setMenu(true)} aria-label="Open menu" className={`${icon} -ml-3 lg:hidden`}><Menu size={22} strokeWidth={1.5} /></button>
            <nav aria-label="Main" className="hidden gap-7 text-[0.95rem] lg:flex">
              {nav.map((l) => <Link key={l.href} href={l.href} className="py-3 transition-colors hover:text-rose">{l.name}</Link>)}
            </nav>
          </div>
          <Link href="/" aria-label="The Thread's Theory, home" className="flex items-center gap-2 sm:gap-2.5">
            <Mark className="h-9 w-auto lg:h-13" />
            <Wordmark className="hidden h-4.5 w-auto min-[375px]:block sm:h-6 lg:h-7" />
          </Link>
          <div className="flex items-center justify-end">
            <nav aria-label="Studio" className="mr-4 hidden gap-7 text-[0.95rem] lg:flex">
              {more.map((l) => <Link key={l.href} href={l.href} className="py-3 transition-colors hover:text-rose">{l.name}</Link>)}
            </nav>
            <button onClick={() => setSearch(true)} aria-label="Search" className={icon}><Search size={20} strokeWidth={1.5} /></button>
            <Link href="/wishlist" aria-label={`Wishlist, ${wish.length} saved`} className={`${icon} hidden sm:grid`}>
              <Heart size={20} strokeWidth={1.5} fill={wish.length ? "var(--color-rose)" : "none"} />
            </Link>
            <button onClick={() => actions.bag(true)} aria-label={`Cart, ${n} items`} className={`${icon} -mr-2.5`}>
              <ShoppingBag size={20} strokeWidth={1.5} />
              {n > 0 && <motion.span key={n} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-rose px-1 text-xs font-semibold text-ink">{n}</motion.span>}
            </button>
          </div>
        </div>
      </header>

      <Sheet open={menu} onClose={() => setMenu(false)} title="Menu">
        <nav aria-label="Mobile" className="flex flex-1 flex-col overflow-y-auto px-7 py-6" onClick={(e) => (e.target as HTMLElement).closest("a") && setMenu(false)}>
          <Link href="/shop" className="py-2 font-display text-4xl">Shop all</Link>
          {categories.map((c) => <Link key={c.id} href={`/shop?c=${c.id}`} className="py-2 font-display text-4xl">{c.name}</Link>)}
          <div className="stitch my-6 text-rose" />
          {[...more, { href: "/wishlist", name: "Wishlist" }].map((l) => <Link key={l.href} href={l.href} className="py-2.5 text-lg">{l.name}</Link>)}
          <p className="mt-auto pt-8 text-smoke">{brand.address.join(", ")}</p>
        </nav>
      </Sheet>

      <Sheet open={search} onClose={closeSearch} title="Search" kind="top">
        <div className="wrap overflow-y-auto pt-6 pb-10">
          <input value={q} onChange={(e) => setQ(e.target.value)} type="search" aria-label="Search products" placeholder="Try linen, floral or tuxedo"
            className="w-full border-b border-ink bg-transparent py-3 font-display text-3xl outline-none placeholder:text-smoke/60 sm:text-5xl" />
          <p className="mt-6 mb-4 text-smoke" aria-live="polite">{term ? `${hits.length} ${hits.length === 1 ? "piece" : "pieces"} found` : "People often start here"}</p>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {hits.map((p) => (
              <li key={p.slug}>
                <Link href={`/product/${p.slug}`} onClick={closeSearch} className="group flex items-center gap-4">
                  <span className="relative h-24 w-19 shrink-0 overflow-hidden bg-line"><Image src={p.shots[0].src} alt="" fill sizes="80px" className="object-cover" style={{ objectPosition: p.shots[0].pos }} /></span>
                  <span><span className="block font-medium group-hover:text-plum">{p.name}</span><span className="text-smoke">{inr(p.price)}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Sheet>
    </>
  );
}
