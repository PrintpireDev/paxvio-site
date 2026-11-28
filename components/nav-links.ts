/**
 * Site-wide links for the header, the mobile menu and the footer, so they never drift apart.
 * Products and services come from lib/products.ts.
 */

/** Header links after the Products menu. */
export const NAV_LINKS = [
  { href: "/websites", label: "Websites" },
  { href: "/#about", label: "About" },
] as const;

/** One Contact link for the footer and the mobile menu (the header has no room for it). */
export const CONTACT_LINK = { href: "/#contact", label: "Contact" } as const;

/** Footer "Company" column. */
export const COMPANY_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/brand", label: "Brand" },
  CONTACT_LINK,
] as const;

export const SIGNUP_URL = "https://builder.paxvio.com/signup";
export const LOGIN_URL = "https://builder.paxvio.com/login";
/**
 * "Builder log in", not "Log in": paxvio.com has several offers now, and the founder asked what "Log in"
 * was for (2026-11-27). Only the DTF builder has accounts.
 */
export const LOGIN_LABEL = "Builder log in";

/** hello@paxvio.com receives mail since 2026-11-28 (PAX-107, verified with outside test emails). */
export const EMAIL = "hello@paxvio.com";
export const MAILTO = `mailto:${EMAIL}`;

/**
 * The home page's one money button, "Become a founding shop" (StoryBrand, 2026-11-28). An email with a subject
 * and three questions, so the first reply already says what the shop's store runs on (Medusa today, Shopify
 * in testing). The offer itself is in founder-os/brain/DECISIONS.md, 2026-11-28.
 */
export const FOUNDING_LABEL = "Become a founding shop";
export const FOUNDING_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Founding shop")}&body=${encodeURIComponent(
  "Shop name:\nWebsite:\nWhat your store runs on (Shopify, Medusa, something else):\n",
)}`;

/** The live example the home page sends people to: the DTF builder running on Printpire's own store. */
export const PRINTPIRE_DTF_URL = "https://www.printpire.com/custom-dtf";

/**
 * The gold header button (desktop header and the mobile menu's bottom button) follows the page
 * (Fable review, 2026-11-27): /websites is for business owners who want a site, not DTF shops, so
 * "Start free" (builder signup) was the wrong ask there. Everywhere else it stays "Start free".
 * Pure function so the server-rendered header and the client mobile menu share one rule.
 */
export function headerCta(pathname: string | null): { label: string; href: string } {
  if (pathname === "/websites" || pathname?.startsWith("/websites/")) {
    return { label: "Tell us about your business", href: MAILTO };
  }
  // Home (StoryBrand, 2026-11-28): one buyer (DTF shops), one money button, the same words top right, in the
  // header section and down the page.
  if (pathname === "/") {
    return { label: FOUNDING_LABEL, href: FOUNDING_MAILTO };
  }
  return { label: "Start free", href: SIGNUP_URL };
}
