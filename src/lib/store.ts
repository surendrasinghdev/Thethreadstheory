"use client";
// Front-end only: bag, wishlist and the last order live in the visitor's browser.
import { useSyncExternalStore } from "react";
import { bySlug } from "./products";

export type Fit = { mode: "size"; size: string } | { mode: "measure"; values: Record<string, number> } | { mode: "studio" };
export type Line = { key: string; slug: string; qty: number; fit: Fit; monogram: string };
export type Order = { id: string; lines: Line[]; total: number; name: string; delivery: string; payment: string };
type State = { cart: Line[]; wish: string[]; order: Order | null; bagOpen: boolean };

const KEY = "threads-theory";
export const MONOGRAM_PRICE = 350;
const empty: State = { cart: [], wish: [], order: null, bagOpen: false };
let state = empty;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    const cart = (saved.cart ?? []).filter((l: Line) => bySlug(l.slug));
    state = { ...empty, ...saved, cart, bagOpen: false };
  } catch { /* start fresh if storage is blocked or damaged */ }
}
function set(patch: Partial<State>) {
  load();
  state = { ...state, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify({ cart: state.cart, wish: state.wish, order: state.order })); } catch { /* private mode */ }
  subs.forEach((f) => f());
}
export function useStore() {
  return useSyncExternalStore(
    (f) => { subs.add(f); return () => { subs.delete(f); }; },
    () => { load(); return state; },
    () => empty,
  );
}

export const linePrice = (l: Line) => ((bySlug(l.slug)?.price ?? 0) + (l.monogram ? MONOGRAM_PRICE : 0)) * l.qty;
export const cartTotal = (c: Line[]) => c.reduce((a, l) => a + linePrice(l), 0);
export const cartCount = (c: Line[]) => c.reduce((a, l) => a + l.qty, 0);
export const fitLabel = (f: Fit) => (f.mode === "size" ? `Size ${f.size}` : f.mode === "measure" ? "Cut to your measurements" : "To be measured at the studio");

export const actions = {
  add(slug: string, fit: Fit, monogram: string, openBag = true) {
    load();
    const key = JSON.stringify([slug, fit, monogram]);
    const has = state.cart.some((l) => l.key === key);
    const cart = has ? state.cart.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l)) : [...state.cart, { key, slug, qty: 1, fit, monogram }];
    set({ cart, bagOpen: openBag });
  },
  qty(key: string, qty: number) {
    set({ cart: qty < 1 ? state.cart.filter((l) => l.key !== key) : state.cart.map((l) => (l.key === key ? { ...l, qty } : l)) });
  },
  wish(slug: string) { load(); set({ wish: state.wish.includes(slug) ? state.wish.filter((s) => s !== slug) : [...state.wish, slug] }); },
  bag(open: boolean) { if (state.bagOpen !== open) set({ bagOpen: open }); },
  place(o: Pick<Order, "name" | "delivery" | "payment">) {
    const id = "TT-" + String(Math.floor(1000 + Math.random() * 9000));
    set({ order: { ...o, id, lines: state.cart, total: cartTotal(state.cart) }, cart: [] });
  },
};
