"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EMAIL, INSTAGRAM, OFFER, PRODUCTS, STORE, bySlug } from "@/lib/content";
import { useCart } from "@/lib/cart";
import { Icon, Stars } from "./ui";

const NAV: [string, string][] = [["Shop", "/#shop"], ["The duo", "/products/the-duo"], ["Why it works", "/#why"], ["For mums", "/#mums"], ["Reviews", "/reviews"], ["Our story", "/#story"]];

export function Header() {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="topbar"><Link href="/#shop">{OFFER.short}</Link><Link className="wide" href="/reviews"><Stars /> Read our reviews</Link><Link className="wide" href="/#approved">Registered on Montaji, Dubai Municipality</Link></div>
      <header className="header">
        <button type="button" className="icon-btn burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon n={menu ? "close" : "menu"} /></button>
        <Link href="/" className="logo" onClick={() => setMenu(false)}><img src="/logo-gold.svg" alt="Aurique home" /></Link>
        <nav className={menu ? "nav open" : "nav"} aria-label="Main">{NAV.map(([l, h]) => <Link key={l} href={h} onClick={() => setMenu(false)}>{l}</Link>)}</nav>
        <button type="button" className="icon-btn bag" aria-label={`Open bag, ${count} items`} onClick={() => setOpen(true)}><Icon n="bag" />{count > 0 && <b>{count}</b>}</button>
      </header>
    </>
  );
}

export function CartDrawer() {
  const { lines, open, setOpen, set, add, total, checkout, count } = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current!; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  const single = !lines["the-duo"] && Object.keys(lines).length === 1 ? Object.keys(lines)[0] : null;
  const other = single === "hydra-glow" ? "rejuvenate" : "hydra-glow";
  return (
    <dialog ref={ref} className="drawer" aria-label="Your bag" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === ref.current) setOpen(false); }}>
      <div className="drawer-in">
        <div className="drawer-top"><h2>Your bag</h2><button type="button" className="icon-btn" aria-label="Close bag" onClick={() => setOpen(false)}><Icon n="close" /></button></div>
        <p className="drawer-offer">{OFFER.short}</p>
        {count === 0 ? <div className="drawer-empty"><p>Your bag is empty.</p><Link className="btn" href="/#shop" onClick={() => setOpen(false)}>See the creams</Link></div> : (
          <>
            <ul className="drawer-list">{Object.entries(lines).map(([slug, n]) => { const p = bySlug(slug); return (
              <li key={slug}><img src={p.image} alt="" /><div><strong>{p.name}</strong><span>{p.price * n} AED</span>
                <div className="qty"><button type="button" aria-label={`Remove one ${p.name}`} onClick={() => set(slug, n - 1)}>−</button><span aria-live="polite">{n}</span><button type="button" aria-label={`Add one ${p.name}`} onClick={() => set(slug, n + 1)}>+</button></div></div></li>); })}</ul>
            {single && <button type="button" className="upsell" onClick={() => add(other)}><img src={bySlug(other).image} alt="" /><span>Add step {other === "rejuvenate" ? "2, for the night" : "1, for the morning"}<b>{bySlug(other).name}, {bySlug(other).price} AED</b></span><i>+</i></button>}
            <div className="drawer-foot"><div><span>Total</span><strong>{total} AED</strong></div><a className="btn" href={checkout}>Go to checkout</a><small>Pay by card, or in 4 with tabby.</small></div>
          </>
        )}
      </div>
    </dialog>
  );
}

export function Footer() {
  return (
    <footer className="footer"><div className="wrap foot-grid">
      <div><img src="/logo-gold.svg" alt="Aurique" className="foot-logo" /><p>Two-step skincare, made in the UAE.</p></div>
      <div><h2>Shop</h2>{PRODUCTS.map((p) => <Link key={p.slug} href={`/products/${p.slug}`}>{p.name}</Link>)}</div>
      <div><h2>Learn</h2><Link href="/#why">Why it works</Link><Link href="/#pump">The airless pump</Link><Link href="/#approved">Our standards</Link><Link href="/reviews">Reviews</Link><Link href="/#faq">Questions</Link></div>
      <div><h2>Say hi</h2><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={INSTAGRAM}>Instagram</a><a href={`${STORE}/policies/privacy-policy`}>Privacy policy</a></div>
    </div><p className="wrap copy">© 2026 Aurique. Made in the UAE.</p></footer>
  );
}
