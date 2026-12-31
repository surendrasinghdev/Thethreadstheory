"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { MapPin, Plus, Ruler, Shirt } from "lucide-react";
import { measuresFor, products, sizes, type Product } from "@/lib/products";
import { actions, MONOGRAM_PRICE, type Fit } from "@/lib/store";
import { asset, brand, inr, wa } from "@/lib/brand";
import { MeasureSheet } from "./measure-sheet";
import { Sheet } from "./sheet";
import { ZoomImage } from "./zoom-image";
import { WishButton } from "./product-card";

const chart = [["S", 38, 34, 17.5], ["M", 40, 36, 18], ["L", 42, 38, 18.5], ["XL", 44, 40, 19], ["2XL", 46, 42, 19.5], ["3XL", 48, 44, 20]];

export function ProductView({ product: p }: { product: Product }) {
  const router = useRouter();
  const [shot, setShot] = useState(0);
  const [mode, setMode] = useState<Fit["mode"]>(p.commission ? "studio" : "size");
  const [size, setSize] = useState("M");
  const [values, setValues] = useState<Record<string, number> | null>(null);
  const [mono, setMono] = useState("");
  // which button sent the shopper to the tape, so we can finish that action afterwards
  const [pending, setPending] = useState<"add" | "buy" | null>(null);
  const [measuring, setMeasuring] = useState(false);
  const [guide, setGuide] = useState(false);
  const family = p.group ? products.filter((x) => x.group === p.group) : [];
  const total = p.price + (mono ? MONOGRAM_PRICE : 0);

  const send = (fit: Fit, buy: boolean) => {
    actions.add(p.slug, fit, mono, !buy);
    if (buy) router.push("/checkout");
  };
  const add = (buy: boolean) => {
    if (mode === "studio") send({ mode }, buy);
    else if (mode === "size") send({ mode, size }, buy);
    else if (values) send({ mode, values }, buy);
    else { setPending(buy ? "buy" : "add"); setMeasuring(true); }
  };
  const modes = [
    { id: "size" as const, name: "Ready size", note: "S to 3XL", Icon: Shirt },
    { id: "measure" as const, name: "I'll measure", note: "Cut for you", Icon: Ruler },
    { id: "studio" as const, name: "Measure me", note: "At our studio", Icon: MapPin },
  ].filter((m) => !(p.commission && m.id === "size"));

  return (
    <div className="wrap pt-5 pb-20 md:pt-8">
      <nav aria-label="Breadcrumb" className="mb-5 text-[0.95rem] text-smoke"><Link className="hover:text-ink" href="/shop">Shop</Link> / <Link className="hover:text-ink capitalize" href={`/shop?c=${p.category}`}>{p.category}</Link> / <span className="text-ink">{p.name}</span></nav>
      <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-26 lg:self-start">
          <div className="grid gap-3 sm:grid-cols-[5rem_1fr]">
            <div className="relative aspect-4/5 overflow-hidden bg-line sm:order-2 lg:max-h-[82dvh] lg:w-full">
              <AnimatePresence initial={false}>
                <motion.div key={shot} className="absolute inset-0" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                  <ZoomImage src={p.shots[shot].src} pos={p.shots[shot].pos} alt={`${p.name}, view ${shot + 1}`} preload={shot === 0} />
                </motion.div>
              </AnimatePresence>
              <WishButton product={p} className="absolute right-4 top-4" />
            </div>
            <div className="flex gap-3 sm:flex-col">
              {p.shots.map((s, i) => (
                <button key={s.src} onClick={() => setShot(i)} aria-label={`Show view ${i + 1}`} aria-pressed={i === shot} className={`relative aspect-4/5 w-18 overflow-hidden sm:w-full ${i === shot ? "outline-2 outline-offset-2 outline-ink" : "opacity-70 hover:opacity-100"}`}>
                  <Image src={s.src} alt="" fill sizes="80px" className="object-cover" style={{ objectPosition: s.pos }} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-[clamp(2.4rem,4.4vw,3.8rem)] leading-none">{p.name}</h1>
          <p className="mt-3 text-lg text-smoke">{p.line}</p>
          <p className="mt-5 text-2xl tabular-nums">{inr(total)}</p>

          {family.length > 1 && (
            <div className="mt-7">
              <p className="mb-3">Colour: <span className="font-medium">{p.colour.name}</span></p>
              <div className="flex gap-3">{family.map((x) => (
                <Link key={x.slug} href={`/product/${x.slug}`} scroll={false} aria-label={x.colour.name} aria-current={x.slug === p.slug ? "page" : undefined} className={`relative size-12 overflow-hidden rounded-full ${x.slug === p.slug ? "outline-2 outline-offset-3 outline-ink" : ""}`}
                  style={{ backgroundColor: x.colour.hex, backgroundImage: `url(${asset(x.shots[0].src)})`, backgroundSize: "520%", backgroundPosition: "52% 55%" }} />
              ))}</div>
            </div>
          )}

          <div className="stitch my-6 text-rose" />

          <fieldset>
            <legend className="mb-3 font-display text-2xl">How should we fit it?</legend>
            <div className={`grid gap-2 ${modes.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
              {modes.map(({ id, name, note, Icon }) => (
                <label key={id} className={`flex flex-col border p-3 transition-colors sm:p-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${mode === id ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
                  <input type="radio" name="fit" className="sr-only" checked={mode === id} onChange={() => setMode(id)} />
                  <Icon size={20} strokeWidth={1.5} className={mode === id ? "text-rose" : ""} />
                  <span className="mt-3 leading-tight font-medium">{name}</span>
                  <span className={`mt-0.5 text-sm ${mode === id ? "text-white/70" : "text-smoke"}`}>{note}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 min-h-24">
            {mode === "size" && (
              <>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Size">
                  {sizes.map((s) => <button key={s} aria-pressed={size === s} onClick={() => setSize(s)} className={`h-12 min-w-14 border px-3 transition-colors ${size === s ? "border-plum bg-petal" : "border-line bg-white hover:border-ink"}`}>{s}</button>)}
                </div>
                <div className="mt-3 flex justify-between gap-4 text-[0.95rem]"><p className="text-smoke">Selected size: {size}</p><button className="link" onClick={() => setGuide(true)}>Size guide</button></div>
              </>
            )}
            {mode === "measure" && (values ? (
              <div className="bg-white p-4">
                <dl className="grid grid-cols-3 gap-x-4 gap-y-2">{measuresFor[p.cut].map((m) => <div key={m.id}><dt className="text-sm text-smoke">{m.name}</dt><dd className="tabular-nums">{values[m.id]} in</dd></div>)}</dl>
                <button className="link mt-4" onClick={() => setMeasuring(true)}>Edit measurements</button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4"><p className="max-w-64">{measuresFor[p.cut].length} measurements, with a drawing for each one.</p><button className="btn btn-line" onClick={() => setMeasuring(true)}>Open the tape</button></div>
            ))}
            {mode === "studio" && <p className="bg-white p-4">Order now and visit us to be measured before we cut. {brand.address.join(", ")}. We&apos;ll message you to fix a time.</p>}
          </div>

          <details className="mt-3">
            <summary className="inline-flex min-h-11 list-none items-center gap-2 [&::-webkit-details-marker]:hidden"><Plus size={17} strokeWidth={1.5} /><span className="link">Add a monogram, {inr(MONOGRAM_PRICE)}</span></summary>
            <div className="flex items-center gap-4 pb-2">
              <input aria-label="Monogram, up to 3 letters" className="field max-w-36 text-center uppercase" maxLength={3} value={mono} placeholder="3 letters" onChange={(e) => setMono(e.target.value.replace(/[^a-z]/gi, "").toUpperCase())} />
              {mono && <motion.span key={mono} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl text-plum italic">{mono}</motion.span>}
            </div>
          </details>

          <div className="sticky bottom-0 z-10 -mx-[clamp(1.1rem,4vw,3.5rem)] mt-6 grid grid-cols-2 gap-3 border-t border-line bg-paper px-[clamp(1.1rem,4vw,3.5rem)] py-3 lg:static lg:mx-0 lg:mt-4 lg:border-0 lg:p-0 [&>.btn]:px-3">
            <button className="btn btn-ink" onClick={() => add(false)}>Add to cart</button>
            <button className="btn btn-rose" onClick={() => add(true)}>Buy now</button>
          </div>
          <a className="mt-4 inline-block py-2" href={wa(`Hello, I have a question about the ${p.name}.`)} target="_blank" rel="noreferrer"><span className="link">Ask the tailor about this piece</span></a>

          <div className="mt-8 border-t border-line">
            {([["The story", <p key="s">{p.story}</p>], ["Cloth and details", <ul key="d" className="list-disc space-y-1 pl-5"><li>{p.cloth}</li>{p.details.map((d) => <li key={d}>{d}</li>)}</ul>], ["Care", <p key="c">{p.care}</p>]] as const).map(([t, body], i) => (
              <details key={t} open={i === 0} className="group border-b border-line">
                <summary className="flex min-h-15 list-none items-center justify-between font-display text-xl [&::-webkit-details-marker]:hidden">{t}<Plus size={20} strokeWidth={1.5} className="transition-transform duration-300 group-open:rotate-45" /></summary>
                <div className="pb-6 text-smoke">{body}</div>
              </details>
            ))}
          </div>
        </div>
      </div>

      <MeasureSheet open={measuring} onClose={() => { setMeasuring(false); setPending(null); }} cut={p.cut} onSave={(v) => { setValues(v); setMeasuring(false); if (pending) send({ mode: "measure", values: v }, pending === "buy"); setPending(null); }} />
      <Sheet open={guide} onClose={() => setGuide(false)} title="Size guide">
        <div className="overflow-y-auto p-5 sm:p-7">
          <p className="mb-5 text-smoke">Body measurements in inches. Between two sizes? Send your own measurements and we&apos;ll cut in between.</p>
          <table className="w-full text-left tabular-nums"><thead><tr className="border-b border-ink">{["Size", "Chest", "Waist", "Shoulder"].map((h) => <th key={h} className="py-3 font-medium">{h}</th>)}</tr></thead>
            <tbody>{chart.map((r) => <tr key={r[0]} className="border-b border-line">{r.map((c, i) => <td key={i} className="py-3">{c}</td>)}</tr>)}</tbody></table>
        </div>
      </Sheet>
    </div>
  );
}
