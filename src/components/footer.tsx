import Link from "next/link";
import { categories } from "@/lib/products";
import { brand, wa } from "@/lib/brand";
import { BespokeDarjee, Mark, Wordmark } from "./logo";

export function Footer() {
  const a = "inline-block py-1.5 text-white/75 transition-colors hover:text-rose";
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap grid gap-12 pt-18 pb-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Mark className="h-24 w-auto" />
          <Wordmark className="mt-5 h-8 w-auto" />
          <BespokeDarjee className="mt-2 h-10 w-auto" />
        </div>
        <div><h2 className="mb-3 text-xl">Shop</h2><ul>{categories.map((c) => <li key={c.id}><Link className={a} href={`/shop?c=${c.id}`}>{c.name}</Link></li>)}</ul></div>
        <div><h2 className="mb-3 text-xl">Studio</h2><ul>
          <li><Link className={a} href="/bespoke">Bespoke and fittings</Link></li>
          <li><Link className={a} href="/studio">Our studio</Link></li>
          <li><Link className={a} href="/wishlist">Wishlist</Link></li>
          <li><a className={a} href={`https://www.instagram.com/${brand.instagram}`} target="_blank" rel="noreferrer">Instagram</a></li>
        </ul></div>
        <address className="not-italic"><h2 className="mb-3 text-xl">Visit or call</h2>
          <a className={a} href={brand.maps} target="_blank" rel="noreferrer">{brand.address[0]}<br />{brand.address[1]}</a><br />
          {brand.phones.map((p) => <a key={p} className={`${a} mr-5`} href={`tel:+91${p.replace(" ", "")}`}>{p}</a>)}<br />
          <a className={a} href={`mailto:${brand.email}`}>{brand.email}</a><br />
          <a className={a} href={wa("Hello, I'd like to know more about your tailoring.")} target="_blank" rel="noreferrer">WhatsApp us</a>
        </address>
      </div>
      <div className="wrap pb-8"><div className="stitch mb-6 text-rose/60" />
        <div className="flex flex-col gap-3 text-sm text-white/60 md:flex-row md:justify-between md:gap-10">
          <p>© 2026 The Thread&apos;s Theory. Design preview: prices, sizes and product details are samples, and no order is really placed.</p>
          <p className="shrink-0">Developed by <span className="text-white">Ktiatechnologies</span></p>
        </div>
      </div>
    </footer>
  );
}
