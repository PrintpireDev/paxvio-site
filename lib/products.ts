/**
 * Everything paxvio.com offers, in one list (PAX-99, 2026-11-27).
 *
 * This list feeds the header Products menu, the mobile menu, the home page "What we make" cards and the
 * footer, so adding a product is one entry here plus one page at /products/<slug>. No redesign.
 *
 * Copy rules: every line restates copy that was fact-checked on 2026-11-27 (see the header comment in
 * app/page.tsx). No em dashes. Paxvio is software, apps and websites (not print-only, not "AI tools").
 */

export type Tone = "live" | "warm" | "neutral";

export type Offer = {
  name: string;
  slug: string;
  /** Internal path, or a full URL when `external` is true. */
  href: string;
  external?: boolean;
  /** "product" shows in the Products menu; "service" (Websites) has its own header link. */
  kind: "product" | "service";
  /** Short status label shown as a pill. */
  status: string;
  tone: Tone;
  /** One line for menus. */
  line: string;
  /** Longer text for the home page card. */
  body: string;
  /** Link text on the home page card. */
  cta: string;
};

export const OFFERS: Offer[] = [
  {
    name: "DTF builder",
    slug: "dtf-builder",
    href: "/products/dtf-builder",
    kind: "product",
    status: "Live",
    tone: "live",
    line: "Gang sheet builder for DTF shops",
    body: "A gang sheet builder that opens on a DTF shop's own store. Customers upload, arrange and order. The shop gets a print-ready file.",
    cta: "See the DTF builder",
  },
  {
    name: "Websites",
    slug: "websites",
    href: "/websites",
    kind: "service",
    status: "Taking clients",
    tone: "warm",
    line: "We design and build websites",
    body: "We design and build websites for businesses of any kind, anywhere, and plan them with you over a call.",
    cta: "See our websites",
  },
  {
    name: "Paxvio QR",
    slug: "qr",
    href: "https://paxvioqr.com",
    external: true,
    kind: "product",
    status: "Live",
    tone: "live",
    line: "QR codes you can point somewhere new",
    body: "QR codes you can point somewhere new after they are printed, designed to match the job, with every scan counted.",
    cta: "Visit paxvioqr.com",
  },
  {
    name: "Shop system",
    slug: "shop-system",
    href: "/products/shop-system",
    kind: "product",
    // Not for sale yet: a business that wants it asks us (see app/products/shop-system/page.tsx).
    status: "By request",
    tone: "neutral",
    line: "Quotes, proofs, payments and tickets",
    body: "Quotes, proofs, payments, an AI assistant and tickets. It runs Printpire every day.",
    cta: "See the shop system",
  },
];

export const PRODUCTS = OFFERS.filter((o) => o.kind === "product");
export const SERVICES = OFFERS.filter((o) => o.kind === "service");
