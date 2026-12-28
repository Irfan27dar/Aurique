"use client";
import { useState } from "react";
import { WHY } from "@/lib/content";
import { Icon } from "./ui";

export function Why() {
  const [i, setI] = useState(0); const s = WHY[i]; const go = (d: number) => setI((i + d + WHY.length) % WHY.length);
  return (
    <section id="why" className="why"><h2 className="h">Why do our creams work?</h2>
      <div className="wrap split">
        <div className="why-img">{WHY.map((w, n) => <img key={w.image} src={w.image} alt="" loading="lazy" className={n === i ? "on" : ""} />)}</div>
        <div className="why-text"><div aria-live="polite" key={i} className="fade"><h3>{s.title}</h3><p>{s.body}</p></div>
          <div className="why-nav"><div className="rail-line"><i style={{ width: `${100 / WHY.length}%`, left: `${(100 / WHY.length) * i}%` }} /></div>
            <button type="button" className="round" aria-label="Previous reason" onClick={() => go(-1)}><Icon n="left" /></button><button type="button" className="round" aria-label="Next reason" onClick={() => go(1)}><Icon n="right" /></button></div></div>
      </div></section>
  );
}
