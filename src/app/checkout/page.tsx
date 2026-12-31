"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Banknote, ChevronDown, CreditCard, Smartphone, Store, Truck } from "lucide-react";
import { CartLine } from "@/components/lines";
import { Steps } from "@/components/steps";
import { brand, inr } from "@/lib/brand";
import { actions, cartCount, cartTotal, useStore, type Line } from "@/lib/store";

const pays = [
  { id: "UPI", note: "GPay, PhonePe, Paytm", Icon: Smartphone },
  { id: "Card", note: "Credit or debit", Icon: CreditCard },
  { id: "Cash on delivery", note: "Pay when it arrives", Icon: Banknote },
];
const checks: Record<string, (v: string) => string> = {
  name: (v) => (v.trim() ? "" : "Enter your name"),
  phone: (v) => (/^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")) ? "" : "Enter a 10-digit mobile number"),
  address: (v) => (v.trim() ? "" : "Enter your address"),
  pin: (v) => (/^[1-9]\d{5}$/.test(v.trim()) ? "" : "Enter a 6-digit PIN code"),
  city: (v) => (v.trim() ? "" : "Enter your city"),
};

function Field({ name, label, error, onFix, className = "", ...rest }: { name: string; label: string; error?: string; onFix: (n: string) => void } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <div className="relative">
        <input id={name} name={name} placeholder=" " aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} onChange={() => error && onFix(name)}
          className={`peer h-15 w-full border bg-white px-4 pt-5 text-base outline-none transition-colors focus:border-ink ${error ? "border-[#b3261e]" : "border-line"}`} {...rest} />
        <label htmlFor={name} className="pointer-events-none absolute top-2 left-4 text-[0.8rem] text-smoke transition-all peer-placeholder-shown:top-4.5 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-[0.8rem]">{label}</label>
      </div>
      {error && <p id={`${name}-error`} className="mt-1.5 text-[0.95rem] text-[#b3261e]">{error}</p>}
    </div>
  );
}

const Items = ({ cart }: { cart: Line[] }) => <ul className="divide-y divide-line">{cart.map((l) => <CartLine key={l.key} line={l} readOnly />)}</ul>;

export default function Page() {
  const { cart } = useStore();
  const router = useRouter();
  const [courier, setCourier] = useState(true);
  const [pay, setPay] = useState(pays[0].id);
  const [placing, setPlacing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const total = inr(cartTotal(cart));
  const n = cartCount(cart);
  const f = (name: string) => ({ name, error: errors[name], onFix: (k: string) => setErrors((e) => ({ ...e, [k]: "" })) });
  const tile = (on: boolean) => `flex min-h-18 items-center gap-3 border p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${on ? "border-ink bg-petal/35" : "border-line bg-white hover:border-ink"}`;

  if (!cart.length && !placing) return <div className="wrap py-24 text-center"><h1 className="mb-6 text-5xl">Your cart is empty</h1><Link href="/shop" className="btn btn-ink">Go to the shop</Link></div>;
  return (
    <div className="wrap pt-8 pb-24 md:pt-12">
      <Steps at={1} />
      <form noValidate className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16" onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const v = Object.fromEntries(new FormData(form)) as Record<string, string>;
        const bad = Object.fromEntries((courier ? Object.keys(checks) : ["name", "phone"]).map((k) => [k, checks[k](v[k] ?? "")]).filter(([, m]) => m));
        setErrors(bad);
        const first = Object.keys(bad)[0];
        if (first) { (form.elements.namedItem(first) as HTMLInputElement).focus(); return; }
        setPlacing(true);
        actions.place({ name: v.name.trim(), delivery: courier ? `${v.address}, ${v.city} ${v.pin}` : `Collect from ${brand.address.join(", ")}`, payment: pay });
        router.push("/order-confirmed");
      }}>
        <div className="space-y-10">
          <h1 className="text-[clamp(2.4rem,5vw,4rem)] leading-none">Checkout</h1>

          <details className="group bg-white px-5 lg:hidden">
            <summary className="flex min-h-15 list-none items-center gap-2 [&::-webkit-details-marker]:hidden">{n} {n === 1 ? "item" : "items"} in your order <ChevronDown size={18} className="transition-transform group-open:rotate-180" /><span className="ml-auto font-medium tabular-nums">{total}</span></summary>
            <Items cart={cart} />
          </details>

          <fieldset>
            <legend className="mb-4 font-display text-2xl">Your details</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field {...f("name")} label="Full name" autoComplete="name" />
              <Field {...f("phone")} label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" />
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-4 font-display text-2xl">Delivery</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {[{ on: true, t: "Deliver to me", d: "Free", Icon: Truck }, { on: false, t: "Collect from studio", d: "Sector 10, Noida", Icon: Store }].map(({ on, t, d, Icon }) => (
                <label key={t} className={tile(courier === on)}><input type="radio" name="delivery" className="sr-only" checked={courier === on} onChange={() => setCourier(on)} /><Icon size={22} strokeWidth={1.5} className="text-plum" /><span><span className="block font-medium">{t}</span><span className="text-[0.95rem] text-smoke">{d}</span></span></label>
              ))}
            </div>
            {courier && (
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Field {...f("address")} label="House no., street and area" autoComplete="street-address" className="col-span-2" />
                <Field {...f("pin")} label="PIN code" inputMode="numeric" maxLength={6} autoComplete="postal-code" />
                <Field {...f("city")} label="City" autoComplete="address-level2" />
              </div>
            )}
          </fieldset>

          <fieldset>
            <legend className="mb-4 font-display text-2xl">Payment</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {pays.map(({ id, note, Icon }) => (
                <label key={id} className={`${tile(pay === id)} sm:flex-col sm:items-start`}><input type="radio" name="pay" className="sr-only" checked={pay === id} onChange={() => setPay(id)} /><Icon size={22} strokeWidth={1.5} className="text-plum" /><span><span className="block font-medium">{id}</span><span className="text-[0.95rem] text-smoke">{note}</span></span></label>
              ))}
            </div>
          </fieldset>

          <div>
            <button className="btn btn-ink min-h-15 w-full text-lg" disabled={placing}>{placing ? "Placing your order" : `Place order, ${total}`}</button>
            <p className="mt-3 text-center text-[0.95rem] text-smoke">Design preview: no payment is taken and no real order is placed.</p>
          </div>
        </div>

        <aside className="hidden self-start bg-white p-8 lg:sticky lg:top-28 lg:block">
          <div className="flex items-baseline justify-between"><h2 className="text-2xl">Your order</h2><Link href="/cart" className="link text-[0.95rem]">Edit cart</Link></div>
          <Items cart={cart} />
          <div className="stitch mb-5 text-rose" />
          <div className="flex justify-between"><span className="text-smoke">Delivery</span><span>Free</span></div>
          <div className="mt-3 flex items-baseline justify-between"><span className="text-lg">Total</span><span className="text-3xl tabular-nums">{total}</span></div>
        </aside>
      </form>
    </div>
  );
}
