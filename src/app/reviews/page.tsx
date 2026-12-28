import type { Metadata } from "next";
import { REVIEWS } from "@/lib/content";
import { Products, ReviewCard } from "@/components/blocks";
export const metadata: Metadata = { title: "Reviews", description: "What people across the UAE say about Aurique." };
export default function Page() {
  return <><section className="wrap sec page-top"><h1 className="h">What people say</h1><div className="rev-grid">{REVIEWS.map((r) => <ReviewCard key={r.id} r={r} link={false} />)}</div></section><section className="wrap sec"><h2 className="h">Try it for yourself</h2><Products /></section></>;
}
