"use client";
import Link from "next/link";
import { ArrowRight, MapPin, Ruler } from "lucide-react";
import { CartLine } from "@/components/lines";
import { Mark } from "@/components/logo";
import { ProductCard } from "@/components/product-card";
import { Steps } from "@/components/steps";
import { inr } from "@/lib/brand";
import { products } from "@/lib/products";
import { cartCount, cartTotal, useStore } from "@/lib/store";

export default function Page() {
  const { cart } = useStore();
  const total = inr(cartTotal(cart));
  const n = cartCount(cart);
  const more = products.filter((p) => !p.commission && !cart.some((l) => l.slug === p.slug)).slice(3, 7);
  if (!cart.length) return (
    <div className="wrap flex flex-col items-center py-20 text-center md:py-28">
      <Mark className="h-28" /><h1 className="mt-8 text-5xl">Your cart is empty</h1><p className="mt-3 mb-8 text-lg text-smoke">Pick something you like and it will show up here.</p><Link href="/shop" className="btn btn-ink">Go to the shop</Link>
    </div>
  );
  return (
    <div className="wrap pt-8 pb-24 md:pt-12">
      <Steps at={0} />
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <section>
          <h1 className="mb-6 text-[clamp(2.4rem,5vw,4rem)] leading-none">Your cart <span className="text-smoke">({n})</span></h1>
          <ul className="space-y-3">{cart.map((l) => <CartLine key={l.key} line={l} card />)}</ul>
        </section>
        <aside className="self-start bg-white p-6 sm:p-8 lg:sticky lg:top-28">
          <h2 className="text-2xl">Order summary</h2>
          <div className="mt-6 flex justify-between"><span className="text-smoke">{n} {n === 1 ? "item" : "items"}</span><span className="tabular-nums">{total}</span></div>
          <div className="mt-2 flex justify-between"><span className="text-smoke">Delivery</span><span>Free</span></div>
          <div className="stitch my-5 text-rose" />
          <div className="flex items-baseline justify-between"><span className="text-lg">Total</span><span className="text-3xl tabular-nums">{total}</span></div>
          <Link href="/checkout" className="btn btn-ink mt-6 w-full">Checkout <ArrowRight size={18} /></Link>
          <Link href="/shop" className="mt-3 block py-2 text-center"><span className="link">Continue shopping</span></Link>
          <ul className="mt-5 space-y-3 border-t border-line pt-5 text-[0.95rem] text-smoke">
            <li className="flex gap-3"><Ruler size={19} strokeWidth={1.5} className="shrink-0 text-plum" />We confirm your fit with you before cutting.</li>
            <li className="flex gap-3"><MapPin size={19} strokeWidth={1.5} className="shrink-0 text-plum" />Prefer to collect? Our studio is in Sector 10, Noida.</li>
          </ul>
        </aside>
      </div>
      <section className="mt-20"><h2 className="mb-7 text-3xl">You may also like</h2><div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">{more.map((p) => <ProductCard key={p.slug} product={p} />)}</div></section>
    </div>
  );
}
