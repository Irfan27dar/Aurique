import Link from "next/link";
import { CONCERNS, INSTAGRAM, MUMS, PUMP, VIDEOS } from "@/lib/content";
import { Approved, Faq, Products, ReviewRail } from "@/components/blocks";
import { Hero } from "@/components/Hero";
import { Why } from "@/components/Why";
import { AddButton, Icon, Loop, Rail } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="shop" className="wrap sec"><h2 className="h">Two creams. One easy routine.</h2><Products /></section>
      <section className="wrap sec reviews-sec"><div className="sec-head"><h2 className="h left">What people say</h2><Link className="text-link" href="/reviews">Read all reviews</Link></div><ReviewRail /></section>
      <section className="wrap sec"><h2 className="h">What does your skin need?</h2>
        <div className="routine"><div className="concerns">{CONCERNS.map((c) => <Link key={c.label} href={`/products/${c.slug}`}><img src={`/images/face-${c.face}.webp`} alt="" loading="lazy" /><span>{c.label}</span><Icon n="right" s={20} /></Link>)}</div>
          <img className="routine-model" src="/images/model-routine.webp" alt="Woman in a pink top holding both Aurique jars" loading="lazy" /></div></section>
      <Why />
      <section id="pump" className="wrap sec"><div className="pump"><div className="pump-vid"><Loop src="press" label="A hand pressing the Hydra Glow pump once, with one line of cream coming out" /></div>
        <div className="pump-text"><h2 className="h left">{PUMP.title}</h2><ul>{PUMP.steps.map(([t, b]) => <li key={t}><strong>{t}</strong><span>{b}</span></li>)}</ul></div></div></section>
      <section className="wrap sec community"><div><h2 className="h left">See it in real life</h2><a className="text-link" href={INSTAGRAM}>Follow @the_aurique</a></div>
        <Rail label="Videos, scroll sideways" className="vid-rail">{VIDEOS.map((v) => <figure key={v.src} className="vid"><Loop src={v.src} label={v.label} /><figcaption>{v.label}</figcaption></figure>)}</Rail></section>
      <section id="mums" className="wrap sec"><div className="mums"><div><h2 className="h left">{MUMS.title}</h2><p className="lead">{MUMS.body}</p>
        <dl>{MUMS.points.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl><AddButton slug="the-duo" label="Add the duo · 248 AED" /><p className="note">{MUMS.note}</p></div>
        <img src="/images/flowers.webp" alt="Hydra Glow jar with pink peonies and blue hydrangeas" loading="lazy" /></div></section>
      <section className="wrap big"><p>Serious actives. Two simple steps. Made right here in the UAE.</p></section>
      <section className="wrap sec"><div className="bundle"><img src="/images/model-bundle.webp" alt="Laughing woman in a blue hat holding both Aurique jars" loading="lazy" />
        <div><h2 className="h left">Get both creams, save 130 AED</h2><p className="lead">Day and night together for 248 AED. That was 378 AED.</p><AddButton slug="the-duo" label="Add both to bag" /></div></div></section>
      <section id="approved" className="wrap sec"><h2 className="h">Checked, registered, made here</h2><Approved /></section>
      <section id="story" className="wrap sec split story"><img src="/images/founder.webp" alt="Sonam Snell, co-founder of Aurique, holding both creams" loading="lazy" />
        <div><h2>Skincare should fit into your life, not the other way around.</h2><p className="lead">Sonam Snell co-founded Aurique as a working mother with no time for an eight-step routine. The answer was two creams with serious actives. One for the morning and one for the night.</p><p><strong>Sonam Snell</strong><br />Co-founder, Aurique</p></div></section>
      <section id="faq" className="wrap sec narrow"><h2 className="h">Good to know</h2><Faq /></section>
    </>
  );
}
