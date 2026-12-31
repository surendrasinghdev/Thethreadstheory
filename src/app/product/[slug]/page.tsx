import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/product-view";
import { ProductCard } from "@/components/product-card";
import { bySlug, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p ? { title: p.name, description: p.line } : {};
}
export default async function Page({ params }: Props) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const near = products.filter((x) => x.slug !== p.slug && x.category === p.category);
  const rest = products.filter((x) => x.category !== p.category && x.slug !== p.slug);
  const pairs = [...rest.filter((x) => x.category === (p.category === "suits" ? "florals" : "trousers")), ...near, ...rest];
  const four = [...new Set(pairs)].slice(0, 4);
  return (
    <>
      <ProductView key={p.slug} product={p} />
      <section className="wrap pt-6 pb-24">
        <h2 className="mb-8 text-4xl">Wear it with</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">{four.map((x) => <ProductCard key={x.slug} product={x} />)}</div>
      </section>
    </>
  );
}
