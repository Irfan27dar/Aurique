"use client";
import { useEffect, useState } from "react";
import { bySlug } from "@/lib/content";
import { AddButton } from "./ui";
export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  return <div className="gallery"><img className="gallery-main" src={images[i]} alt={`${name}, picture ${i + 1}`} /><div>{images.map((s, n) => <button type="button" key={s} aria-label={`Show picture ${n + 1}`} aria-pressed={n === i} onClick={() => setI(n)}><img src={s} alt="" /></button>)}</div></div>;
}
/** Phone only: keeps the buy button in reach once the main one has scrolled away. */
export function StickyBuy({ slug }: { slug: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0)); io.observe(document.getElementById("buy")!); return () => io.disconnect(); }, []);
  return <div className={`sticky-buy ${show ? "on" : ""}`} inert={!show}><strong>{bySlug(slug).short}</strong><AddButton slug={slug} /></div>;
}
