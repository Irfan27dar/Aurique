import Link from "next/link";
import { APPROVED, FAQ, PRODUCTS, REGISTRATION_NUMBER, REVIEWS, type Product } from "@/lib/content";
import { HoverClip } from "./HoverClip";
import { AddButton, Icon, Rail, Stars } from "./ui";

export function ProductCard({ p }: { p: Product }) {
  return (
    <article className="card"><Link href={`/products/${p.slug}`} className="card-img"><HoverClip image={p.image} clip={p.clip} alt={p.name} /><span className="save">Save {p.was - p.price} AED</span></Link>
      <p className="card-when">{p.when}</p><h3><Link href={`/products/${p.slug}`}>{p.name}</Link></h3><p className="card-line">{p.line}</p>
      <p className="price"><strong>{p.price} AED</strong> <s aria-label={`Was ${p.was} AED`}>{p.was} AED</s></p><AddButton slug={p.slug} label="Add to bag" /></article>
  );
}
export const Products = ({ skip }: { skip?: string }) => <div className="cards">{PRODUCTS.filter((p) => p.slug !== skip).map((p) => <ProductCard key={p.slug} p={p} />)}</div>;

export const ReviewCard = ({ r, link = true }: { r: (typeof REVIEWS)[number]; link?: boolean }) => {
  const inner = <><div className="rev-top"><Stars /><span>{r.product}</span></div><h3>{r.title}</h3><p>{r.body}</p><footer><strong>{r.name}</strong> {r.place}</footer></>;
  return link ? <Link href={`/reviews/#${r.id}`} className="rev">{inner}</Link> : <article id={r.id} className="rev">{inner}<Link className="text-link" href={`/products/${r.slug}`}>Shop {r.product === "Both creams" ? "the duo" : r.product}</Link></article>;
};
export const ReviewRail = ({ slug }: { slug?: string }) => <Rail label="Customer reviews, scroll sideways" className="rev-rail">{REVIEWS.filter((r) => !slug || slug === "the-duo" || r.slug === slug || r.slug === "the-duo").map((r) => <ReviewCard key={r.id} r={r} />)}</Rail>;

export const Approved = () => (
  <ul className="badges">{APPROVED.map((a) => <li key={a.title}><Icon n={a.icon} s={46} /><strong>{a.title}</strong><span>{a.body}{a.icon === "check" && REGISTRATION_NUMBER ? ` No. ${REGISTRATION_NUMBER}` : ""}</span></li>)}</ul>
);
export const Faq = () => <div className="faq">{FAQ.map(([q, a]) => <details key={q} name="faq"><summary>{q}<Icon n="down" /></summary><p>{a}</p></details>)}</div>;
