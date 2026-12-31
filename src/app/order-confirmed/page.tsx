"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { CartLine } from "@/components/lines";
import { logoPaths as p } from "@/components/logo-paths";
import { Steps } from "@/components/steps";
import { inr, wa } from "@/lib/brand";
import { useStore } from "@/lib/store";

export default function Page() {
  const { order } = useStore();
  if (!order) return <div className="wrap py-20"><h1 className="mb-6 text-5xl">No recent order</h1><Link href="/shop" className="btn btn-ink">Browse the shop</Link></div>;
  return (
    <div className="wrap pt-8 pb-24 md:pt-12">
    <Steps at={2} />
    <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <div>
        <svg viewBox="205 20 320 316" className="h-36" aria-hidden>
          <path d={p.letters} fillRule="evenodd" /><path d={p.needle} fill="var(--color-rose)" fillRule="evenodd" />
          <motion.path d={p.thread} fill="none" stroke="var(--color-plum)" strokeWidth="3.2" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, ease: "easeInOut" }} />
        </svg>
        <h1 className="mt-8 text-[clamp(2.6rem,6vw,5rem)] leading-none">Thank you, {order.name.split(" ")[0]}</h1>
        <p className="mt-5 max-w-md text-lg text-smoke">Your order is placed. Keep this number for when you message us.</p>
        <p className="mt-6 font-display text-4xl text-plum">{order.id}</p>
        <h2 className="mt-12 text-2xl">What happens next</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-plum">
          <li>We message you to confirm the fit and the cloth.</li><li>Your piece is cut and stitched.</li><li>It is checked, pressed and sent to you, or kept ready at the studio.</li>
        </ol>
        <div className="mt-9 flex flex-wrap gap-3"><Link href="/shop" className="btn btn-ink">Keep shopping</Link><a className="btn btn-line" href={wa(`Hello, I have a question about order ${order.id}.`)} target="_blank" rel="noreferrer">Message the studio</a></div>
      </div>
      <aside className="self-start bg-white p-6 sm:p-8">
        <ul className="divide-y divide-line">{order.lines.map((l) => <CartLine key={l.key} line={l} readOnly />)}</ul>
        <div className="stitch my-5 text-rose" />
        <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 [&_dd]:text-right"><dt className="text-smoke">Delivery</dt><dd>{order.delivery}</dd><dt className="text-smoke">Payment</dt><dd>{order.payment}</dd><dt className="text-xl">Total</dt><dd className="text-xl tabular-nums">{inr(order.total)}</dd></dl>
      </aside>
    </div>
    </div>
  );
}
