import type { Metadata } from "next";
import { OFFER, PRODUCTS, bySlug } from "@/lib/content";
import { Approved, Products, ReviewRail } from "@/components/blocks";
import { Gallery, StickyBuy } from "@/components/Product";
import { AddButton, Tabby } from "@/components/ui";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const p = bySlug((await params).slug); return { title: p.name, description: p.line, openGraph: { images: [p.image] } }; }
export default async function Page({ params }: P) {
  const p = bySlug((await params).slug);
  return (
    <>
      <section className="wrap pdp"><Gallery images={p.gallery} name={p.name} />
        <div className="pdp-info"><p className="card-when">{p.when}</p><h1>{p.name}</h1><div className="gold-rule" /><p className="lead">{p.line}</p>
          <p className="price big-price"><strong>{p.price} AED</strong> <s aria-label={`Was ${p.was} AED`}>{p.was} AED</s> <span className="save">Save {p.was - p.price} AED</span></p>
          <ul className="ticks">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <div id="buy"><AddButton slug={p.slug} className="btn wide-btn" /></div><div className="pay"><Tabby>4 payments of {p.price / 4} AED</Tabby></div><p className="small">{OFFER.short}. {p.size}.</p>
          <details open><summary>What&apos;s inside</summary><dl className="actives">{p.actives.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl></details>
          <details><summary>How to use it</summary><ol>{p.how.map((x) => <li key={x}>{x}</li>)}</ol></details>
          <details open><summary>Before you start</summary><p>{p.care}</p></details></div></section>
      <section className="wrap sec"><h2 className="h left">What people say</h2><ReviewRail slug={p.slug} /></section>
      <section className="wrap sec"><h2 className="h">Checked, registered, made here</h2><Approved /></section>
      <section className="wrap sec"><h2 className="h">Goes well with</h2><Products skip={p.slug} /></section>
      <StickyBuy slug={p.slug} />
    </>
  );
}
