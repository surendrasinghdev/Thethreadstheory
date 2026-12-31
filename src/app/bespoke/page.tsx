import type { Metadata } from "next";
import Image from "next/image";
import { Booking } from "@/components/booking";
import { Process } from "@/components/process";

export const metadata: Metadata = { title: "Bespoke and fittings" };
const makes = [
  { t: "For men", items: ["Formal wear", "Traditional wear", "Designer suits"] },
  { t: "For women", items: ["Designer formals"] },
];
export default function Page() {
  return (
    <>
      <section className="on-dark bg-ink text-white">
        <div className="wrap grid gap-10 pt-12 md:grid-cols-[1.1fr_1fr] md:gap-16 md:pt-20">
          <div className="pb-10 md:pb-20">
            <h1 className="text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.98]">Yours, from the first line drawn</h1>
            <p className="mt-6 max-w-lg text-lg text-white/75">Bring an idea, a photo or only an occasion. We sketch it, choose the cloth with you, and cut it to your body.</p>
            <a href="#book" className="btn btn-rose mt-8">Book a fitting</a>
            <div className="mt-14 grid max-w-lg grid-cols-2 gap-8">{makes.map((m) => <div key={m.t}><h2 className="text-2xl text-rose">{m.t}</h2><ul className="mt-2 text-lg leading-loose">{m.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</div>
          </div>
          <div className="relative min-h-[26rem] overflow-hidden bg-[#dcd9d4]"><Image src="/images/sketch.jpg" alt="Design sketch of a bandhgala, front and back, with handwritten notes on cloth, buttons and trim" fill preload sizes="(min-width:768px) 45vw, 92vw" className="object-cover object-top" /></div>
        </div>
      </section>
      <section className="wrap grid gap-14 py-18 md:grid-cols-2 md:gap-20 md:py-28"><h2 className="text-[clamp(2.3rem,5vw,4.4rem)] leading-[1.02]">Four steps, one thread</h2><Process /></section>
      <section id="book" className="bg-petal"><div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="relative min-h-72 overflow-hidden"><Image src="/images/rolls.jpg" alt="Four rolls of printed shirting with the studio's label" fill sizes="(min-width:1024px) 40vw, 92vw" className="object-cover object-[50%_75%]" /></div>
        <Booking />
      </div></section>
    </>
  );
}
