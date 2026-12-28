"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { PRODUCTS, STORE, bySlug } from "./content";

type Lines = Record<string, number>;
type Cart = { lines: Lines; count: number; total: number; open: boolean; setOpen: (o: boolean) => void; add: (slug: string, n?: number) => void; set: (slug: string, n: number) => void; checkout: string };
const Ctx = createContext<Cart | null>(null);
const KEY = "aurique-bag";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Lines>({});
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      const ok: Lines = {};
      for (const p of PRODUCTS) if (Number.isInteger(raw?.[p.slug]) && raw[p.slug] > 0) ok[p.slug] = Math.min(raw[p.slug], 10);
      setLines(ok);
    } catch { /* a broken saved bag just starts empty */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* private mode */ } }, [lines, ready]);

  const set = (slug: string, n: number) => setLines((l) => { const next = { ...l }; if (n <= 0) delete next[slug]; else next[slug] = Math.min(n, 10); return next; });
  const add = (slug: string, n = 1) => { setLines((l) => ({ ...l, [slug]: Math.min((l[slug] || 0) + n, 10) })); setOpen(true); };

  const variants: Record<string, number> = {};
  let count = 0, total = 0;
  for (const [slug, n] of Object.entries(lines)) {
    const p = bySlug(slug); count += n; total += p.price * n;
    for (const v of p.variants) variants[v] = (variants[v] || 0) + n;
  }
  const checkout = `${STORE}/cart/${Object.entries(variants).map(([v, n]) => `${v}:${n}`).join(",")}`;
  return <Ctx.Provider value={{ lines, count, total, open, setOpen, add, set, checkout }}>{children}</Ctx.Provider>;
}
export const useCart = () => useContext(Ctx)!;
