"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useCart } from "@/lib/cart";
import { bySlug } from "@/lib/content";

const P: Record<string, ReactNode> = {
  bag: <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V7a3 3 0 0 1 6 0v1" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />, close: <path d="m6 6 12 12M18 6 6 18" />,
  left: <path d="m14 6-6 6 6 6" />, right: <path d="m10 6 6 6-6 6" />, down: <path d="m6 10 6 6 6-6" />,
  check: <><path d="M12 3 5 6v5c0 5 3 8.400 7 10 4-1.600 7-5 7-10V6l-7-3Z" /><path d="m9 12 2.200 2.200L15.500 10" /></>,
  factory: <><path d="M4 20V10l5 3v-3l5 3V5h5v15H4Z" /><path d="M8 17h.01M12 17h.01M16 17h.01" /></>,
  bunny: <><path d="M9 11C7 8 7 3 9 3s2.500 4 2.500 7M15 11c2-3 2-8 0-8s-2.500 4-2.500 7" /><path d="M12 10c-4 0-6 2.500-6 5.500S8.500 21 12 21s6-2.500 6-5.500S16 10 12 10Z" /><path d="M10 15h.01M14 15h.01M12 17.500v.5" /></>,
  leaf: <><path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15Z" /><path d="M5 19c3-5 6-7.500 10-10" /></>,
  play: <path d="M8 5v14l11-7L8 5Z" fill="currentColor" />, pause: <path d="M8 5v14M16 5v14" strokeWidth={3} />,
};
export const Icon = ({ n, s = 24 }: { n: string; s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>
);

export const Stars = () => <span className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>;

export function AddButton({ slug, className = "btn", label }: { slug: string; className?: string; label?: string }) {
  const { add } = useCart();
  return <button type="button" className={className} onClick={() => add(slug)}>{label ?? `Add to bag · ${bySlug(slug).price} AED`}</button>;
}

/** Sideways scrolling row with arrows and a progress line, like the reference. */
export function Rail({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState({ x: 0, w: 1, fits: true });
  useEffect(() => {
    const el = ref.current!;
    const f = () => { const max = el.scrollWidth - el.clientWidth; setS({ x: max > 0 ? el.scrollLeft / max : 0, w: el.clientWidth / el.scrollWidth, fits: max < 4 }); };
    f(); el.addEventListener("scroll", f, { passive: true });
    const ro = new ResizeObserver(f); ro.observe(el);
    return () => { el.removeEventListener("scroll", f); ro.disconnect(); };
  }, []);
  const go = (d: number) => ref.current!.scrollBy({ left: d * ref.current!.clientWidth * 0.7, behavior: "smooth" });
  return (
    <div className={`rail ${className}`}>
      <div className="rail-track" ref={ref} tabIndex={0} role="region" aria-label={label}>{children}</div>
      {!s.fits && <div className="rail-nav">
        <div className="rail-line"><i style={{ width: `${s.w * 100}%`, left: `${s.x * (1 - s.w) * 100}%` }} /></div>
        <button type="button" className="round" aria-label="Scroll back" disabled={s.x < 0.01} onClick={() => go(-1)}><Icon n="left" /></button>
        <button type="button" className="round" aria-label="Scroll forward" disabled={s.x > 0.99} onClick={() => go(1)}><Icon n="right" /></button>
      </div>}
    </div>
  );
}

/** Muted loop that only loads and plays while on screen. */
export function Loop({ src, label, controls = true }: { src: string; label: string; controls?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false);
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !stopped.current) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v); return () => io.disconnect();
  }, []);
  const toggle = () => { const v = ref.current!; if (v.paused) { stopped.current = false; v.play().catch(() => {}); } else { stopped.current = true; v.pause(); } };
  return (
    <>
      <video ref={ref} src={`/video/${src}.mp4`} poster={`/video/${src}.webp`} muted loop playsInline preload="none" aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {controls && <button type="button" className="vid-btn" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} video: ${label}`}><Icon n={playing ? "pause" : "play"} s={18} /></button>}
    </>
  );
}

/** Tabby badge, the official logo from tabby's own widget. */
export const Tabby = ({ children }: { children: ReactNode }) => <span className="pill"><img src="/tabby.svg" alt="tabby" width={51} height={20} />{children}</span>;
