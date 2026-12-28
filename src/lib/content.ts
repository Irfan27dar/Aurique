/* ALL WORDS ON THE SITE LIVE HERE.
   When the new copy comes in, change it in this file only.
   Prices, reviews and claims were taken from theaurique.com on 28 Dec 2026. */

export const STORE = "https://theaurique.com"; // Shopify checkout
export const INSTAGRAM = "https://www.instagram.com/the_aurique";
export const EMAIL = "info@theaurique.com";

/* Launch offer. Change the date (or the whole line) here when the offer changes. */
export const OFFER = {
  short: "Free delivery all over the UAE until 31 December",
  title: "Free delivery,",
  titleSoft: "all over the UAE",
  body: "Order one cream or both. We bring it to any emirate for free until 31 December.",
};

/* Dubai Municipality registration. Put the number from the owner between the
   quotes and it shows on the approval banner and in the badge row. */
export const REGISTRATION_NUMBER = "";

export type Product = {
  slug: string; name: string; short: string; when: string; price: number; was: number;
  variants: string[]; image: string; clip: string; tint: "pink" | "blue" | "mix"; line: string;
  points: string[]; actives: [string, string][]; how: string[]; care: string; gallery: string[]; size: string;
};

const HYDRA = "48667054997745";
const NIGHT = "48666426769649";

export const PRODUCTS: Product[] = [
  {
    slug: "hydra-glow", name: "Hydra Glow Day Cream", short: "Hydra Glow", when: "Step 1 · Morning", price: 119, was: 179,
    variants: [HYDRA], image: "/images/card-hydra.webp", clip: "/video/card-hydra.mp4", tint: "pink", size: "50 g",
    line: "All-day moisture with a soft, even glow.",
    points: ["Hydrates and plumps with hyaluronic acid", "Evens the look of dark spots", "Sinks in fast, no film under SPF"],
    actives: [["Tranexamic acid", "Helps fade the look of dark spots and uneven tone."], ["Niacinamide", "Evens the look of skin tone and supports the skin barrier."], ["Ceramide NP", "Helps your skin hold on to moisture."], ["Hyaluronic acid", "Holds water in the skin for a plumper look."]],
    how: ["Start with clean, dry skin.", "Smooth one pump over your face and neck.", "Finish with SPF."],
    care: "Patch test first. Stop using it if your skin stings or stays red.",
    gallery: ["/images/card-hydra.webp", "/images/why-hydrate.webp", "/images/shop-hydra-2.webp", "/images/shop-hydra-3.webp"],
  },
  {
    slug: "rejuvenate", name: "Rejuvenate+ Night Cream", short: "Rejuvenate+", when: "Step 2 · Night", price: 129, was: 199,
    variants: [NIGHT], image: "/images/card-night.webp", clip: "/video/card-night.mp4", tint: "blue", size: "50 g",
    line: "Retinal that works while you sleep.",
    points: ["Smooths the look of fine lines with retinal", "Three peptides for firmer-looking skin", "Ceramides hold moisture in overnight"],
    actives: [["Retinal", "Helps smooth the look of fine lines and uneven texture."], ["Three peptides", "Help your skin look firmer."], ["Niacinamide", "Helps improve the look of uneven tone."], ["Ceramide NP", "Helps your skin hold on to moisture overnight."]],
    how: ["Start with clean, dry skin. Stay away from the eye area.", "Smooth one pump over your face. Start with two or three nights a week.", "Wear SPF the next morning."],
    care: "This cream has retinal in it. If you are pregnant or breastfeeding, ask your doctor first. A little dryness in the first weeks is common. Patch test first and stop if it stings or stays red.",
    gallery: ["/images/card-night.webp", "/images/why-retinal.webp", "/images/shop-night-2.webp", "/images/shop-night-3.webp"],
  },
  {
    slug: "the-duo", name: "The Two-Step Duo", short: "The Duo", when: "Both steps · Best value", price: 248, was: 378,
    variants: [HYDRA, NIGHT], image: "/images/card-duo.webp", clip: "/video/card-duo.mp4", tint: "mix", size: "2 x 50 g",
    line: "Your whole routine. One cream for the day, one for the night.",
    points: ["Hydra Glow for your mornings", "Rejuvenate+ for your nights", "You save 130 AED"],
    actives: [["Hyaluronic acid", "Holds water in the skin for a plumper look."], ["Tranexamic acid", "Helps fade the look of dark spots, every morning."], ["Retinal", "Helps smooth the look of fine lines at night."], ["Three peptides", "Help your skin look firmer."]],
    how: ["Morning: clean skin, one pump of Hydra Glow, then SPF.", "Night: clean skin, then one pump of Rejuvenate+.", "Start the night cream with two or three nights a week."],
    care: "The night cream has retinal in it. If you are pregnant or breastfeeding, ask your doctor first. Patch test both creams before you start.",
    gallery: ["/images/card-duo.webp", "/images/why-clean.webp", "/images/why-uae.webp", "/images/shop-duo-2.webp"],
  },
];
export const bySlug = (s: string) => PRODUCTS.find((p) => p.slug === s)!;

export type Slide = { id: string; eyebrow?: string; title: string; soft: string; body: string; cta: string; href: string; image: string; tone: "pink" | "blue" | "rose"; video?: string };
export const HERO: Slide[] = [
  { id: "two-steps", eyebrow: "Why choose Aurique?", title: "Your skincare routine", soft: "in just 2 steps", body: "Hydrate and brighten with Hydra Glow by day, then renew and smooth with retinal-powered Rejuvenate+ by night.", cta: "Shop the duo", href: "/products/the-duo", image: "/images/hero-duo.webp", tone: "pink" },
  { id: "pump", eyebrow: "Why choose Aurique?", title: "Freshness", soft: "in every pump", body: "Our airless pump system helps protect active ingredients from air exposure and contamination, delivering the right amount with every press.", cta: "See the pump", href: "/#pump", image: "/images/hero-pump.webp", tone: "blue" },
  { id: "reviews", eyebrow: "Why choose Aurique?", title: "250+ reviews", soft: "and counting", body: "Discover why our customers are making Aurique part of their daily skincare ritual, from lasting hydration to visibly smoother, more radiant skin.", cta: "Read the reviews", href: "/reviews", image: "/images/hero-reviews.webp", tone: "rose" },
  { id: "approved", eyebrow: "Why choose Aurique?", title: "Made in the UAE,", soft: "held to international standards", body: "Montaji registered and manufactured to internationally recognised GMP and ISO standards, with quality and care behind every formulation.", cta: "See our standards", href: "/#approved", image: "/images/hero-approved.webp", tone: "blue" },
  { id: "mums", title: "Made for mums", soft: "with no spare time", body: "Two creams, one pump each. Under two minutes, morning and night.", cta: "Why mums love it", href: "/#mums", image: "/images/hero-mums.webp", tone: "pink" },
  { id: "delivery", title: OFFER.title, soft: OFFER.titleSoft, body: OFFER.body, cta: "Shop now", href: "/#shop", image: "/images/hero-delivery.webp", tone: "pink" },
];

export const FACTS = ["Made in the UAE", "Montaji registered", "Vegan friendly", "Never tested on animals", "GMP certified", "ISO 22716", "Airless pump", "4 payments with tabby"];

export const CONCERNS: { label: string; slug: string; face: number }[] = [
  { label: "Dry skin", slug: "hydra-glow", face: 7 }, { label: "Fine lines", slug: "rejuvenate", face: 2 },
  { label: "Dark spots", slug: "hydra-glow", face: 1 }, { label: "Rough texture", slug: "rejuvenate", face: 8 },
  { label: "Dull skin", slug: "hydra-glow", face: 5 }, { label: "Firmer look", slug: "rejuvenate", face: 0 },
  { label: "No time at all", slug: "the-duo", face: 6 }, { label: "For him", slug: "the-duo", face: 4 },
];

export const WHY = [
  { title: "Retinal, one step ahead of retinol", body: "Your skin has to change vitamin A before it can use it. Retinal sits one step closer to that active form than retinol. So we built the night cream around it.", image: "/images/why-retinal.webp" },
  { title: "More than a moisturiser", body: "Hydra Glow keeps your skin soft all day. It also has tranexamic acid and niacinamide, which help even out the look of dark spots.", image: "/images/why-hydrate.webp" },
  { title: "Nothing in the jar for show", body: "Both creams are vegan friendly and never tested on animals. Every ingredient is there to do a job. No fillers just to make the label longer.", image: "/images/why-clean.webp" },
  { title: "Made here, and sold direct", body: "We make both creams in the UAE and sell them straight to you. No middleman. So you pay for the cream, not the mark-up.", image: "/images/why-uae.webp" },
];

export const PUMP = {
  title: "Why our jars have a pump",
  steps: [["Press once", "One press gives you one dose. That covers your face and neck."], ["Keep it clean", "Your fingers never go in the jar, so the rest stays as it was."], ["Less air gets in", "The airless pump limits contact with air, which matters for actives like retinal."]],
};

export const MUMS = {
  title: "Skincare that fits around the kids",
  body: "Our co-founder Sonam is a working mum. She had no time for eight steps, so she made it two.",
  points: [["Under two minutes", "One pump in the morning, one at night."], ["Nothing to work out", "Green jar for the day. Black jar for the night."], ["Sinks in fast", "Hydra Glow leaves no film, so SPF goes on straight after."], ["Kind to your budget", "Both creams for 248 AED. No shelf full of bottles."]],
  note: "Pregnant or breastfeeding? Rejuvenate+ has retinal in it, so please ask your doctor before you use it.",
};

export const APPROVED = [
  { icon: "check", title: "Montaji registered", body: "Registered on Dubai Municipality's product system." },
  { icon: "factory", title: "GMP and ISO 22716", body: "Made in a certified facility." },
  { icon: "bunny", title: "Cruelty free", body: "Never tested on animals." },
  { icon: "leaf", title: "Vegan friendly", body: "No animal-derived ingredients." },
];

/* Word for word from the reviews on theaurique.com. */
export const REVIEWS = [
  { id: "sara", product: "Both creams", slug: "the-duo", title: "Finally a routine I stick to", body: "Two steps and I'm done, morning and night. Five weeks in and my skin looks calmer and brighter, especially across my cheeks.", name: "Sara M.", place: "Dubai" },
  { id: "omar", product: "Hydra Glow", slug: "hydra-glow", title: "Light enough for the Dubai heat", body: "I can't stand heavy creams in summer. Hydra Glow sinks in within seconds, no shine, and my sunscreen sits on top without pilling.", name: "Omar K.", place: "Abu Dhabi" },
  { id: "priya", product: "Rejuvenate+", slug: "rejuvenate", title: "My first retinal, no drama", body: "Started three nights a week like the card says. A little dryness in the first week, then nothing. The texture on my forehead is much smoother.", name: "Priya R.", place: "Sharjah" },
  { id: "layla", product: "Hydra Glow", slug: "hydra-glow", title: "That glow is real", body: "The dark spots I picked up last summer look softer after a month. Two friends asked what I changed. Just this.", name: "Layla H.", place: "Dubai" },
  { id: "james", product: "Both creams", slug: "the-duo", title: "Bought it for my wife, now I use it too", body: "I'm a one-product person and this is two, but they take a minute. Skin feels less tight after the gym and looks less tired.", name: "James T.", place: "Dubai Marina" },
  { id: "noor", product: "Rejuvenate+", slug: "rejuvenate", title: "I wake up looking rested", body: "Even after short nights my skin looks plumper in the morning. The pump jar feels expensive and one pump is plenty.", name: "Noor A.", place: "Al Ain" },
  { id: "elena", product: "Hydra Glow", slug: "hydra-glow", title: "My skin barrier is back", body: "I over-exfoliated and my skin was a mess. Hydra Glow every morning calmed it down in about two weeks. Now it's my staple.", name: "Elena V.", place: "JLT, Dubai" },
];

export const VIDEOS = [
  { src: "desk", label: "Five-minute desk routine" }, { src: "heat", label: "Tested in the Dubai heat" },
  { src: "pump", label: "One press, one dose" }, { src: "flip", label: "Two steps, not ten" },
  { src: "founder", label: "From our co-founder" }, { src: "english", label: "The two-step routine" },
];

export const FAQ = [
  ["Which cream should I start with?", "If you want hydration, glow and help with dark spots, start with Hydra Glow in the morning. If you care more about fine lines and texture, start with Rejuvenate+ at night. For the full routine, use both."],
  ["I have never used retinal. Is that okay?", "Yes, just go slow. Start with two or three nights a week, then build up. Some dryness or tingling in the first weeks is common. Patch test first, and wear SPF every morning."],
  ["Can I use it if I'm pregnant or breastfeeding?", "Rejuvenate+ has retinal in it, so ask your doctor first."],
  ["Is Aurique for men too?", "Yes. It's for anyone who wants healthy-looking skin without a shelf full of products."],
  ["How do delivery and payment work?", `${OFFER.short}. You can pay by card, or split it into 4 interest-free payments with tabby.`],
  ["Can I return a product?", "All sales are final, so we can't accept returns."],
];
