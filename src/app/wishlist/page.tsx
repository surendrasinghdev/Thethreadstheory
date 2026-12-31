"use client";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { useStore } from "@/lib/store";

export default function Page() {
  const { wish } = useStore();
  const list = products.filter((p) => wish.includes(p.slug));
  return (
    <div className="wrap pt-10 pb-24 md:pt-16">
      <h1 className="mb-8 text-[clamp(2.6rem,6vw,5rem)] leading-none">Wishlist</h1>
      {list.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        : <><p className="mb-6 text-lg text-smoke">Tap the heart on anything you like and it waits here.</p><Link href="/shop" className="btn btn-ink">Browse the shop</Link></>}
    </div>
  );
}
