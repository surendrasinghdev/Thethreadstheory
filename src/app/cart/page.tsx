"use client";
import Link from "next/link";
import { CartLine } from "@/components/lines";
import { Mark } from "@/components/logo";
import { inr } from "@/lib/brand";
import { cartTotal, useStore } from "@/lib/store";

export default function Page() {
  const { cart } = useStore();
  return (
    <div className="wrap pt-10 pb-24 md:pt-16">
      <h1 className="mb-8 text-[clamp(2.6rem,6vw,5rem)] leading-none">Your bag</h1>
      {cart.length === 0 ? (
        <div className="py-10"><Mark className="h-24" /><p className="mt-6 mb-6 text-lg">Nothing cut for you yet.</p><Link href="/shop" className="btn btn-ink">Browse the shop</Link></div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <ul className="divide-y divide-line border-y border-line">{cart.map((l) => <CartLine key={l.key} line={l} />)}</ul>
          <aside className="self-start bg-white p-6 sm:p-8 lg:sticky lg:top-28">
            <h2 className="text-2xl">Summary</h2>
            <div className="mt-5 flex justify-between"><span>Subtotal</span><span className="tabular-nums">{inr(cartTotal(cart))}</span></div>
            <div className="mt-2 flex justify-between"><span>Delivery</span><span>Free</span></div>
            <div className="stitch my-5 text-rose" />
            <div className="flex justify-between text-xl"><span>Total</span><span className="tabular-nums">{inr(cartTotal(cart))}</span></div>
            <Link href="/checkout" className="btn btn-ink mt-6 w-full">Checkout</Link>
            <Link href="/shop" className="mt-4 block py-2 text-center"><span className="link">Keep looking</span></Link>
          </aside>
        </div>
      )}
    </div>
  );
}
