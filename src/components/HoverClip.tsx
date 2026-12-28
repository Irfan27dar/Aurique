"use client";
import { useEffect, useRef, useState } from "react";

/** A still photo that comes to life on hover or keyboard focus. The clip starts and ends on the photo itself, so it loops cleanly.
 *  Touch screens have no hover, so there it plays while the photo is in view. */
export function HoverClip({ image, clip, alt }: { image: string; clip: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current, link = v?.closest("a");
    if (!v || !link || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0, want = false;
    const play = () => { want = true; clearTimeout(timer); if (!v.paused && v.readyState > 2) setOn(true); v.play().catch(() => {}); };
    const stop = () => { want = false; setOn(false); clearTimeout(timer); timer = window.setTimeout(() => { v.pause(); v.currentTime = 0; }, 450); };
    const playing = () => { if (want) setOn(true); };
    v.addEventListener("playing", playing);
    // fetch the clip shortly before the photo scrolls into view, so it starts at once
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.preload = "auto"; if (v.readyState === 0) v.load(); if (want) play(); near.disconnect(); } }, { rootMargin: "300px" });
    near.observe(link);
    const touch = matchMedia("(hover: none)").matches;
    const seen = new IntersectionObserver(([e]) => (e.intersectionRatio >= .6 ? play() : stop()), { threshold: [0, .6] });
    if (touch) seen.observe(link);
    else { link.addEventListener("pointerenter", play); link.addEventListener("pointerleave", stop); link.addEventListener("focus", play); link.addEventListener("blur", stop); }
    return () => {
      clearTimeout(timer); near.disconnect(); seen.disconnect(); v.removeEventListener("playing", playing);
      link.removeEventListener("pointerenter", play); link.removeEventListener("pointerleave", stop); link.removeEventListener("focus", play); link.removeEventListener("blur", stop);
    };
  }, []);
  return <><img src={image} alt={alt} loading="lazy" /><video ref={ref} className={on ? "on" : undefined} src={clip} muted loop playsInline preload="none" aria-hidden tabIndex={-1} /></>;
}
