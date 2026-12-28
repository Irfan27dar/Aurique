"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FACTS, HERO } from "@/lib/content";
import { Icon, Stars, Tabby } from "./ui";

const MS = 3500; // time each banner stays up; the progress bar follows it
export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const x0 = useRef<number | null>(null);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);
  const stop = paused || hold;
  useEffect(() => { if (stop) return; const t = setTimeout(() => setI((n) => (n + 1) % HERO.length), MS); return () => clearTimeout(t); }, [i, stop]);
  const step = (d: number) => setI((n) => (n + d + HERO.length) % HERO.length);
  return (
    <section className="hero" aria-roledescription="carousel" aria-label="What's new at Aurique"
      onFocus={(e) => setHold(e.target.matches(":focus-visible"))} onBlur={() => setHold(false)}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (x0.current === null) return; const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 45) step(d < 0 ? 1 : -1); x0.current = null; }}>
      {HERO.map((s, n) => (
        <div key={s.id} className={`slide ${s.tone} ${n === i ? "on" : ""}`} inert={n !== i} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${HERO.length}`}>
          <img src={s.image} alt="" className={`slide-img s-${s.id}`} fetchPriority={n === 0 ? "high" : "low"} />
          <div className="slide-text">{s.eyebrow && <span className="eyebrow">{s.eyebrow}</span>}
            {n === 0 ? <h1>{s.title} <em>{s.soft}</em></h1> : <h2>{s.title} <em>{s.soft}</em></h2>}
            <p>{s.body}</p><Link className="btn" href={s.href} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>{s.cta}</Link>
          </div>
        </div>
      ))}
      <div className="pills"><Tabby>Buy now, pay later</Tabby><span className="pill">Free UAE delivery</span></div>
      <Link href="/reviews" className="hero-pill"><Stars /><span>See what people say</span></Link>
      <div className="dots">
        {HERO.map((s, n) => <button type="button" key={s.id} aria-label={`Show slide ${n + 1}: ${s.title} ${s.soft}`} aria-current={n === i} onClick={() => setI(n)}><i key={n === i ? "a" : "b"} className={n === i ? (stop ? "full" : "run") : ""} style={{ animationDuration: `${MS}ms` }} /></button>)}
        <button type="button" className="dots-pause" aria-label={paused ? "Play slides" : "Pause slides"} onClick={() => setPaused(!paused)}><Icon n={paused ? "play" : "pause"} s={14} /></button>
      </div>
      <div className="ticker"><ul>{FACTS.map((f) => <li key={f}>{f}</li>)}</ul><ul aria-hidden="true">{FACTS.map((f) => <li key={f}>{f}</li>)}</ul></div>
    </section>
  );
}
