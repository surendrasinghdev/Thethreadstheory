import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { PrintPicker } from "@/components/print-picker";
import { Process } from "@/components/process";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/motion";
import { SketchToCoat } from "@/components/sketch-to-coat";
import { bySlug, inCategory } from "@/lib/products";
import { brand, wa } from "@/lib/brand";

const doors = [
  { c: "designer", name: "Designer", img: "coatworn", pos: "55% 30%" },
  { c: "suits", name: "Suits", img: "blush", pos: "50% 30%" },
  { c: "linen", name: "Linen", img: "chambray", pos: "50% 30%" },
  { c: "florals", name: "Florals", img: "pinkworn", pos: "50% 25%" },
  { c: "women", name: "Women", img: "cocoaw", pos: "60% 30%" },
];
const h2 = "text-[clamp(2.3rem,5vw,4.4rem)] leading-[1.02]";

export default function Home() {
  const linen = [...inCategory("linen").filter((p) => !p.women), bySlug("ecru-linen-trousers")!];
  return (
    <>
      <Hero />

      <section aria-label="Shop by collection" className="on-dark bg-ink">
        <div className="panels rail md:gap-1.5 md:overflow-hidden">
          {doors.map((d) => (
            <Link key={d.c} href={`/shop?c=${d.c}`} className="panel relative h-[26rem] min-w-[68vw] snap-center overflow-hidden text-white sm:min-w-[42vw] md:h-[34rem] md:min-w-0">
              <Image src={`/images/${d.img}.jpg`} alt="" fill sizes="(min-width:768px) 36vw, 68vw" className="object-cover" style={{ objectPosition: d.pos }} />
              <span className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/5 to-transparent" />
              <span className="absolute bottom-6 left-6 font-display text-3xl lg:text-4xl">{d.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap py-18 md:py-28">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal className="relative aspect-10/11 overflow-hidden"><Image src="/images/rack.jpg" alt="Four linen shirts on wooden hangers in blue, graphite, tan and cocoa" fill sizes="(min-width:768px) 48vw, 92vw" className="object-cover" /></Reveal>
          <Reveal className="self-end" delay={0.1}>
            <h2 className={h2}>One shirt, many possibilities</h2>
            <p className="mt-5 max-w-lg text-lg text-smoke">Tailored trousers for work, denim for weekends, pyjamas for effortless comfort. However you wear the linen shirt, the fit does the talking.</p>
            <Link href="/shop?c=linen" className="btn btn-ink mt-8">Shop the linen edit</Link>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {linen.map((p, i) => <Reveal key={p.slug} delay={i * 0.07}><ProductCard product={p} /></Reveal>)}
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="wrap grid items-center gap-12 py-18 md:grid-cols-2 md:gap-20 md:py-28">
          <SketchToCoat />
          <Reveal>
            <h2 className={h2}>From this, <em>to this</em></h2>
            <p className="mt-5 max-w-md text-lg text-white/75">Every designer piece starts as a pen drawing in our studio, notes in the margin and all. Slide across to see where this one ended up.</p>
            <Link href="/product/midnight-sash-bandhgala" className="btn btn-rose mt-8">See the bandhgala</Link>
          </Reveal>
        </div>
        <div className="wrap grid gap-4 pb-18 md:grid-cols-[1fr_1fr_0.9fr] md:gap-6 md:pb-28">
          <Link href="/product/sher-tuxedo" className="group relative aspect-4/5 overflow-hidden md:aspect-auto"><Image src="/images/sher.jpg" alt="Sher tuxedo on a stand" fill sizes="(min-width:768px) 34vw, 92vw" className="object-cover transition-transform duration-[1.2s] ease-cloth group-hover:scale-104" /></Link>
          <div className="relative hidden aspect-4/5 overflow-hidden md:block"><Image src="/images/sleeve.jpg" alt="Lion embroidered down the sleeve in gold thread" fill sizes="34vw" className="object-cover object-[50%_25%]" /></div>
          <div className="flex flex-col justify-end py-4">
            <h2 className="text-4xl text-zari lg:text-5xl">The Sher tuxedo</h2>
            <p className="mt-4 text-lg text-white/75">Hours of hand embroidery. One extraordinary coat. A lion runs from shoulder to cuff and the rest stays quiet.</p>
            <Link href="/product/sher-tuxedo" className="link mt-6 self-start text-lg">See the tuxedo</Link>
          </div>
        </div>
      </section>

      <PrintPicker />

      <section className="wrap grid gap-14 py-18 md:grid-cols-2 md:gap-20 md:py-28">
        <div className="md:sticky md:top-32 md:self-start">
          <h2 className={h2}>How a piece gets made</h2>
          <div className="relative mt-8 aspect-2/1 overflow-hidden"><Image src="/images/cloth.jpg" alt="Folded suiting with a tailor's tape across it" fill sizes="(min-width:768px) 45vw, 92vw" className="object-cover" /></div>
          <Link href="/bespoke" className="btn btn-ink mt-8">Start a bespoke piece</Link>
        </div>
        <Process />
      </section>

      <section className="bg-[#bdb9a8]">
        <div className="grid items-center lg:grid-cols-[1fr_1.15fr]">
          <h2 className="px-[clamp(1.1rem,4vw,3.5rem)] py-12 text-[clamp(2.8rem,6vw,5.8rem)] leading-[0.98] lg:pl-[max(clamp(1.1rem,4vw,3.5rem),calc((100vw-86rem)/2+3.5rem))]">Not made to fit a size. Made to fit you.</h2>
          <div className="relative aspect-1080/1110 lg:aspect-auto lg:h-[44rem]"><Image src="/images/family-group.jpg" alt="Five people of different ages and builds, all in the same cocoa linen shirt" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover object-top" /></div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-18 md:grid-cols-[1.2fr_1fr] md:gap-20 md:py-28">
        <h2 className={h2}>Come by the studio, touch the cloth, get measured</h2>
        <div className="self-end text-lg">
          <p>{brand.address[0]}<br />{brand.address[1]}</p>
          <p className="mt-3">{brand.phones.map((p) => <a key={p} className="mr-6" href={`tel:+91${p.replace(" ", "")}`}>{p}</a>)}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn btn-ink" href={brand.maps} target="_blank" rel="noreferrer">Get directions</a>
            <a className="btn btn-line" href={wa("Hello, I'd like to visit the studio.")} target="_blank" rel="noreferrer">WhatsApp us</a>
          </div>
        </div>
      </section>
    </>
  );
}
