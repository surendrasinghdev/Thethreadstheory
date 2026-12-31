import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { brand, wa } from "@/lib/brand";

export const metadata: Metadata = { title: "Our studio" };
export default function Page() {
  return (
    <>
      <section className="wrap grid items-end gap-10 pt-12 pb-18 md:grid-cols-[1.3fr_1fr] md:gap-16 md:pt-20 md:pb-28">
        <h1 className="text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.98]">Forty years of mastery, one needle at a time</h1>
        <p className="text-lg text-smoke">The Thread&apos;s Theory is a heritage tailoring studio in Noida for bespoke formals and timeless style. We call ourselves a bespoke darjee, because that is the craft: one person, measured properly, and a garment that belongs to nobody else.</p>
      </section>
      <div className="grid md:grid-cols-[1.35fr_1fr]">
        <div className="relative aspect-4/3 md:aspect-auto md:min-h-[36rem]"><Image src="/images/sleeve.jpg" alt="Gold hand embroidery on a black sleeve" fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover object-[50%_25%]" /></div>
        <div className="on-dark flex flex-col justify-center bg-ink px-[clamp(1.1rem,4vw,3.5rem)] py-14 text-white"><h2 className="text-4xl lg:text-5xl">Patience, precision and purpose</h2><p className="mt-5 max-w-md text-lg text-white/75">Every masterpiece begins with a single stitch. Our designer coats carry hours of hand embroidery, and our everyday linen shirts get the same attention to how they sit on you.</p><Link href="/shop?c=designer" className="btn btn-rose mt-8 self-start">See the designer collection</Link></div>
      </div>
      <section className="wrap grid gap-10 py-18 md:grid-cols-3 md:py-28">
        <div><h2 className="text-3xl">Visit</h2><p className="mt-3 text-lg">{brand.address[0]}<br />{brand.address[1]}</p><a className="link mt-3 inline-block" href={brand.maps} target="_blank" rel="noreferrer">Get directions</a></div>
        <div><h2 className="text-3xl">Call or message</h2><p className="mt-3 text-lg">{brand.phones.map((p) => <a key={p} className="block" href={`tel:+91${p.replace(" ", "")}`}>+91 {p}</a>)}</p><a className="link mt-3 inline-block" href={wa("Hello, I'd like to know more about your tailoring.")} target="_blank" rel="noreferrer">WhatsApp us</a></div>
        <div><h2 className="text-3xl">Write or follow</h2><p className="mt-3 text-lg"><a className="block break-all" href={`mailto:${brand.email}`}>{brand.email}</a></p><a className="link mt-3 inline-block" href={`https://www.instagram.com/${brand.instagram}`} target="_blank" rel="noreferrer">@{brand.instagram}</a></div>
      </section>
    </>
  );
}
