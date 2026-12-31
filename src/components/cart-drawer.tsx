"use client";
import Link from "next/link";
import { actions, cartTotal, useStore } from "@/lib/store";
import { inr } from "@/lib/brand";
import { Mark } from "./logo";
import { CartLine } from "./lines";
import { Sheet } from "./sheet";

export function CartDrawer() {
  const { cart, bagOpen } = useStore();
  const close = () => actions.bag(false);
  return (
    <Sheet open={bagOpen} onClose={close} title="Your bag">
      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <Mark className="h-24" />
          <p className="mt-6 text-lg">Nothing cut for you yet.</p>
          <Link href="/shop" onClick={close} className="btn btn-ink mt-6">Browse the shop</Link>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-5 sm:px-7">{cart.map((l) => <CartLine key={l.key} line={l} onNavigate={close} />)}</ul>
          <div className="border-t border-line bg-white px-5 py-5 sm:px-7">
            <div className="mb-4 flex justify-between text-lg"><span>Subtotal</span><span className="font-medium tabular-nums">{inr(cartTotal(cart))}</span></div>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/cart" onClick={close} className="btn btn-line">View bag</Link>
              <Link href="/checkout" onClick={close} className="btn btn-ink">Checkout</Link>
            </div>
          </div>
        </>
      )}
    </Sheet>
  );
}
