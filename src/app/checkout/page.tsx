"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CartLine } from "@/components/lines";
import { brand, inr } from "@/lib/brand";
import { actions, cartTotal, useStore } from "@/lib/store";

const pays = ["UPI", "Credit or debit card", "Net banking", "Cash on delivery"];
export default function Page() {
  const { cart } = useStore();
  const router = useRouter();
  const [delivery, setDelivery] = useState("courier");
  const [pay, setPay] = useState(pays[0]);
  const [placing, setPlacing] = useState(false);
  const total = inr(cartTotal(cart));
  const card = (on: boolean) => `flex min-h-14 items-center gap-3 border px-4 py-3 transition-colors ${on ? "border-ink bg-petal/35" : "border-line bg-white hover:border-ink"}`;

  if (cart.length === 0 && !placing) return <div className="wrap py-20"><h1 className="mb-6 text-5xl">Your bag is empty</h1><Link href="/shop" className="btn btn-ink">Browse the shop</Link></div>;
  return (
    <form className="wrap grid gap-12 pt-10 pb-24 md:pt-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      setPlacing(true);
      actions.place({ name: String(f.get("name")), delivery: delivery === "courier" ? `${f.get("address")}, ${f.get("city")} ${f.get("pin")}` : `Collect from ${brand.address.join(", ")}`, payment: pay });
      router.push("/order-confirmed");
    }}>
      <div className="space-y-12">
        <h1 className="text-[clamp(2.6rem,6vw,5rem)] leading-none">Checkout</h1>
        <section><h2 className="mb-5 text-3xl">Who is it for?</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 sm:col-span-2">Full name<input className="field" name="name" autoComplete="name" required /></label>
            <label className="grid gap-1.5">Mobile number<input className="field" name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9+ ]{10,14}" title="A 10-digit mobile number" required /></label>
            <label className="grid gap-1.5">Email<input className="field" name="email" type="email" autoComplete="email" required /></label>
          </div>
        </section>
        <section><h2 className="mb-5 text-3xl">How will you get it?</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {[["courier", "Deliver to me", "Free"], ["collect", "Collect from the studio", "Sector 10, Noida"]].map(([id, t, d]) => (
              <label key={id} className={card(delivery === id)}><input type="radio" name="delivery" checked={delivery === id} onChange={() => setDelivery(id)} className="size-4 accent-plum" /><span><span className="block font-medium">{t}</span><span className="text-[0.95rem] text-smoke">{d}</span></span></label>
            ))}
          </div>
          {delivery === "courier" && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 sm:col-span-2">Address<input className="field" name="address" autoComplete="street-address" required /></label>
              <label className="grid gap-1.5">City<input className="field" name="city" autoComplete="address-level2" required /></label>
              <label className="grid gap-1.5">PIN code<input className="field" name="pin" inputMode="numeric" autoComplete="postal-code" pattern="[1-9][0-9]{5}" title="A 6-digit PIN code" required /></label>
            </div>
          )}
        </section>
        <section><h2 className="mb-5 text-3xl">How would you like to pay?</h2>
          <div className="grid gap-3 sm:grid-cols-2">{pays.map((x) => <label key={x} className={card(pay === x)}><input type="radio" name="pay" checked={pay === x} onChange={() => setPay(x)} className="size-4 accent-plum" /><span className="font-medium">{x}</span></label>)}</div>
          <p className="mt-4 text-[0.95rem] text-smoke">This is a design preview. No payment is taken and no order reaches the studio.</p>
        </section>
      </div>
      <aside className="self-start bg-white p-6 sm:p-8 lg:sticky lg:top-28">
        <h2 className="text-2xl">Your order</h2>
        <ul className="divide-y divide-line">{cart.map((l) => <CartLine key={l.key} line={l} readOnly />)}</ul>
        <div className="stitch mb-5 text-rose" />
        <div className="flex justify-between text-xl"><span>Total</span><span className="tabular-nums">{total}</span></div>
        <button className="btn btn-ink mt-6 w-full" disabled={placing}>{placing ? "Placing order" : `Place order, ${total}`}</button>
      </aside>
    </form>
  );
}
