import { pageMetadata } from "@/lib/metadata";
import { EMAIL, MAILTO } from "@/components/nav-links";
import { Eyebrow } from "@/components/site/ui";
import { ClosingCta, PageHero, WorkShowcase } from "@/components/site/sections";
import { BTN_GHOST_DARK, BTN_GOLD, CARD, H2, H3, MUTED, WRAP } from "@/components/site/styles";

/**
 * /websites: our websites service (multi-page redesign, PAX-99, 2026-11-27).
 *
 * Packages: owner-approved 2026-11-27 (founder-os brain/research-websites-2026-11/08-pricing-rules.md,
 * printpire-store src/lib/websites/pricing-config.ts). SITE_PACKAGES below is copied exactly from the
 * one-page design; change it only when those sources change.
 * "How we work" restates the approved line "we plan it with you over a phone or video call, design it,
 * build it and look after it once it is live". Do NOT add durations, revision counts or extras here: the
 * only timelines we state are the ones in the package lines.
 * Open decision for Berlin (docs/SITE-PLAN-2026-11-27.md): whether websites live here or on
 * printpire.com/websites. This page exists so the preview can show the paxvio.com option.
 * Copy rules: no em dashes in UI strings. Contact: hello@paxvio.com has no mailbox yet (PAX-107).
 */

export const metadata = pageMetadata({
  title: "Websites for businesses | Paxvio",
  description:
    "We design and build websites for businesses of any kind, anywhere. Plan it with us over a phone or video call. Four packages, from $600, with a monthly fee while we look after it.",
  path: "/websites",
});

const SITE_PACKAGES: { name: string; price: string; monthly: string; body: string; popular?: boolean }[] = [
  { name: "Simple", price: "$600", monthly: "then $29 a month", body: "Up to 5 pages. Live in 2 to 3 weeks." },
  {
    name: "Online Store",
    price: "$1,200",
    monthly: "then $49 a month",
    body: "Up to 5 pages and 25 products, with online payments. Live in 3 to 4 weeks.",
    popular: true,
  },
  {
    name: "Store Plus",
    price: "$1,700",
    monthly: "then $79 a month",
    body: "Up to 10 pages and 100 products, with online payments. Live in 4 to 6 weeks.",
  },
  {
    name: "Custom",
    price: "After a call",
    monthly: "priced for your business",
    body: "Built around how your business works, like printpire.com.",
  },
];

const HOW: [string, string][] = [
  ["Plan it with you", "We plan the site with you on a phone or video call."],
  ["Design", "We design the pages."],
  ["Build", "We build the site."],
  ["Look after it", "Once it is live, we look after it. The monthly fee covers updates, backups and help."],
];

export default function WebsitesPage() {
  return (
    <main id="main-content" className="bg-off-white text-navy text-[17px] leading-[1.55]">
      {/* HERO + OUR WORK */}
      <PageHero
        eyebrow="Websites"
        titleId="web-hero-h"
        title="We build websites for businesses."
        lede={
          <p>
            Any kind of business, anywhere. We plan it with you over a phone or video call, design it, build it and
            look after it once it is live. This site is one we built, and so are these.
          </p>
        }
        actions={
          <>
            <a href={MAILTO} className={BTN_GOLD}>
              Tell us about your business
            </a>
            <a href="#packages" className={BTN_GHOST_DARK}>
              See packages
            </a>
          </>
        }
      >
        <div className={`${WRAP} pt-14 pb-20 lg:pb-24`}>
          <h2 id="work-h" className="sr-only">
            Sites we built
          </h2>
          <WorkShowcase onDark priority />
        </div>
      </PageHero>

      {/* PACKAGES */}
      <section id="packages" aria-labelledby="packages-h" className={`${WRAP} scroll-mt-24 pt-24 pb-14`}>
        <Eyebrow>Packages</Eyebrow>
        <h2 id="packages-h" className={`${H2} max-w-[720px]`}>
          A price to build it, then a monthly fee.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              data-package={pkg.name}
              className={`relative flex flex-col gap-2 rounded-[18px] border bg-white p-6 ${
                pkg.popular ? "border-navy shadow-[0_12px_40px_rgba(10,22,40,0.12)]" : "border-[#E5E2DA]"
              }`}
            >
              {pkg.popular ? (
                <span className="absolute -top-3 left-6 rounded-full bg-navy px-2.5 py-1 text-xs font-bold text-white">
                  Best for most shops
                </span>
              ) : null}
              <h3 className="text-[19px] font-bold">{pkg.name}</h3>
              <p className="text-[34px] font-bold leading-tight tracking-[-0.02em] tabular-nums">{pkg.price}</p>
              <p className="text-sm font-medium text-[#7A6420]">{pkg.monthly}</p>
              <p className={`mt-1 text-[15px] ${MUTED}`}>{pkg.body}</p>
            </div>
          ))}
        </div>
        <p className={`mt-7 max-w-[620px] text-sm ${MUTED}`}>
          One-time price to build it. The monthly fee covers updates, backups and help while we look after your site.
        </p>
      </section>

      {/* HOW WE WORK */}
      <section aria-labelledby="how-h" className={`${WRAP} pt-10 pb-24`}>
        <div className="border-t border-[#E5E2DA] pt-16">
          <Eyebrow>How we work</Eyebrow>
          <h2 id="how-h" className={`${H2} max-w-[720px]`}>
            From a call to a site that is live.
          </h2>
          <ol className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW.map(([title, body], i) => (
              <li key={title} className={`${CARD} p-7`}>
                <p className="flex size-9 items-center justify-center rounded-[10px] bg-navy font-bold text-gold">
                  {i + 1}
                </p>
                <h3 className={`mt-5 ${H3}`}>{title}</h3>
                <p className={`mt-2.5 ${MUTED}`}>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <ClosingCta
        id="start"
        title="Tell us about your business."
        body={
          <>
            Email <strong className="text-white">{EMAIL}</strong> with what your business does, and we plan the site
            with you over a phone or video call.
          </>
        }
        actions={
          <a href={MAILTO} className={BTN_GOLD}>
            Tell us about your business
          </a>
        }
      />
    </main>
  );
}
