"use client";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { actions, fitLabel, linePrice, type Line } from "@/lib/store";
import { bySlug } from "@/lib/products";
import { inr } from "@/lib/brand";

export function CartLine({ line, onNavigate, readOnly, card }: { line: Line; onNavigate?: () => void; readOnly?: boolean; card?: boolean }) {
  const p = bySlug(line.slug);
  if (!p) return null;
  const btn = "grid size-10 place-items-center hover:bg-line";
  return (
    <li className={`flex gap-4 ${card ? "bg-white p-3 sm:gap-6 sm:p-4" : "py-5"}`}>
      <Link href={`/product/${p.slug}`} onClick={onNavigate} className={`relative shrink-0 ${card ? "h-35 w-28 sm:h-45 sm:w-36" : "h-31 w-25"} overflow-hidden bg-line`}>
        <Image src={p.shots[0].src} alt={p.name} fill sizes="150px" className="object-cover" style={{ objectPosition: p.shots[0].pos }} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-3">
          <Link href={`/product/${p.slug}`} onClick={onNavigate} className="font-medium leading-snug">{p.name}</Link>
          <span className="tabular-nums">{inr(linePrice(line))}</span>
        </div>
        <p className="mt-1 text-[0.95rem] text-smoke">{fitLabel(line.fit)}{line.monogram && `, monogram ${line.monogram}`}</p>
        {readOnly ? <p className="mt-auto text-[0.95rem] text-smoke">Quantity {line.qty}</p> : (
          <div className="mt-auto flex items-center justify-between pt-2">
            <div className="flex items-center border border-line bg-white">
              <button className={btn} aria-label={`One less ${p.name}`} onClick={() => actions.qty(line.key, line.qty - 1)}><Minus size={15} /></button>
              <span className="w-7 text-center tabular-nums">{line.qty}</span>
              <button className={btn} aria-label={`One more ${p.name}`} onClick={() => actions.qty(line.key, line.qty + 1)}><Plus size={15} /></button>
            </div>
            <button className="link text-[0.95rem] text-smoke" onClick={() => actions.qty(line.key, 0)}>Remove</button>
          </div>
        )}
      </div>
    </li>
  );
}
