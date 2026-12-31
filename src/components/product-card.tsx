"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { actions, useStore } from "@/lib/store";
import { products, type Product } from "@/lib/products";
import { inr } from "@/lib/brand";

export function WishButton({ product, className = "" }: { product: Product; className?: string }) {
  const on = useStore().wish.includes(product.slug);
  return (
    <button onClick={() => actions.wish(product.slug)} aria-pressed={on} aria-label={`Save ${product.name}`} className={`grid size-11 place-items-center rounded-full bg-white/90 text-ink transition-transform active:scale-90 ${className}`}>
      <Heart size={19} strokeWidth={1.6} fill={on ? "var(--color-plum)" : "none"} stroke={on ? "var(--color-plum)" : "currentColor"} />
    </button>
  );
}

export function ProductCard({ product: p, sizes = "(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw", dark }: { product: Product; sizes?: string; dark?: boolean }) {
  const [a, b] = p.shots;
  const family = p.group ? products.filter((x) => x.group === p.group) : [];
  return (
    <article className="group relative">
      <div className="relative aspect-4/5 overflow-hidden bg-line">
        <Image src={a.src} alt={p.name} fill sizes={sizes} className="object-cover transition-transform duration-[1.2s] ease-cloth group-hover:scale-104" style={{ objectPosition: a.pos }} />
        {b && <Image src={b.src} alt="" fill sizes={sizes} className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" style={{ objectPosition: b.pos }} />}
      </div>
      <div className="mt-3 flex flex-wrap justify-between gap-x-4">
        <h3 className="font-sans text-base font-medium tracking-normal"><Link href={`/product/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link></h3>
        <p className="tabular-nums">{inr(p.price)}</p>
      </div>
      <p className={`mt-0.5 text-[0.95rem] ${dark ? "text-white/70" : "text-smoke"}`}>{p.commission ? "Made to measure only" : family.length > 1 ? `${family.length} colours` : p.colour.name}</p>
      <WishButton product={p} className="absolute right-3 top-3" />
    </article>
  );
}
