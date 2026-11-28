import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { EMAIL, FOUNDING_LABEL, FOUNDING_MAILTO, PRINTPIRE_DTF_URL } from "@/components/nav-links";
import { BrowserFrame, CheckList, Eyebrow } from "@/components/site/ui";
import { ClosingCta } from "@/components/site/sections";
import {
  BTN_GHOST_DARK,
  BTN_GHOST_LIGHT,
  BTN_GOLD,
  CARD,
  H2,
  H2_SM,
  H2_XS,
  MUTED,
  TEXT_LINK,
  WRAP,
} from "@/components/site/styles";

/**
 * paxvio.com home page: ONE buyer (DTF transfer shops), ONE product (the DTF builder), ONE money button
 * ("Become a founding shop"). Berlin's "yes", 2026-11-28. The BrandScript, the wireframe and the test log are in
 * Paxvio-inc/brand/STORYBRAND-DTF-BUILDER.md. Read it before changing a word here.
 *
 * Why: the two-lane version ("Less back and forth. More business.", websites + tools for any business) failed
 * an outsider's 5-second test. The StoryBrand rule is one want, one villain, one controlling idea, one direct button
 * per page; other offers live on their own pages (/websites, /products/*) and in the header menu.
 *
 * Controlling idea, word for word the /products/dtf-builder title so the two pages repeat each other:
 *   "Your customers build the gang sheet. You print it."
 * Page order is the book's wireframe: header > stakes > value > guide > plan > the offer (explanation) >
 * try it (lead generator) > junk drawer (other offers, about) > closing (controlling idea + button).
 *
 * Facts used, all checked 2026-11-28:
 *   - Founding offer: founder-os/brain/DECISIONS.md 2026-11-28 (first 10 shops, Growth $129 per 30 days, free
 *     setup, billing starts at the first real order, the title, a direct line).
 *   - builder.paxvio.com/pricing (live): Growth $129 / 30 days, 1,800 sq ft included, then 2% per order.
 *   - printpire.com/custom-dtf runs the builder (hero screenshot taken 2026-11-28; live since June 2026).
 *   - Store support: Medusa stores today (how printpire.com runs); the Shopify app is in testing (PAX-69).
 *   - 300 DPI file at the exact sheet size, picture checks, background removal, Auto Build: the DTF page,
 *     checked against paxvio-builder origin/main 2026-11-27.
 * Promise wording (price lock, cancel anytime) approved by the founder 2026-11-28: changing it changes a commitment.
 * Copy rules: no em dashes; no "DC"/"DMV"; no customer counts, logos or testimonials (no outside shops yet).
 *
 * Old anchors kept so links land: #products, #dtf, #websites, #about, #contact.
 */

export const metadata = pageMetadata({
  title: "Paxvio | Your customers build the gang sheet. You print it.",
  description:
    "A gang sheet builder on your own website for DTF transfer shops. Customers upload their art, lay it out and pay, and you get a 300 DPI print file. 10 founding shops get it set up for them, free.",
  path: "/",
});

/* STAKES: the cost of the file back and forth. A pinch, not a pound. */
const STAKES = [
  "Files arrive by text and email, too small or with a background, and you fix them yourself.",
  "Every order means back and forth about size, layout and price.",
  "Customers who want to order tonight buy where they can.",
];

/* VALUE: three benefits, one line each. */
const VALUE: [string, string][] = [
  ["Orders arrive ready to print", "Every order comes with a 300 DPI file at the exact sheet size."],
  [
    "The builder fixes the art",
    "It checks every picture, warns before one prints soft, removes backgrounds and lays out the sheet.",
  ],
  ["Customers order any hour", "On your website, under your name, with the price updating as they build."],
];

/* PLAN: "the founding setup". Step 3 is the success. */
const PLAN: [string, string][] = [
  ["Email us about your shop", "Your website, your sheet sizes and what your store runs on."],
  ["We set it up, free", "Your sizes, your prices, your brand. You pay nothing until it takes its first real order."],
  ["Customers build. You print.", "Orders arrive with the print file ready to go."],
];

/* THE OFFER (founder-os/brain/DECISIONS.md 2026-11-28). */
const OFFER = [
  "We set it up for you, free",
  "You pay nothing until your builder takes its first real order",
  "Your price never goes up while you stay", // a promise (decision item 5), approved 2026-11-28
  "Cancel anytime. No contract.", // a promise (decision item 6), approved 2026-11-28
  "A direct line to our founder, and a say in what we build next",
  "The Founding Shop title",
];

const STORES: [string, string][] = [
  ["Medusa stores", "Ready today. That is how printpire.com runs."],
  ["Shopify", "Our app is in testing. Ask to be one of the first shops on it."],
  ["Something else", "Tell us what your store runs on, and we will tell you if we can connect it."],
];

export default function Home() {
  return (
    <main id="main-content" className="bg-off-white text-navy text-[17px] leading-[1.55]">
      {/* 1. HEADER: the offer, the controlling idea, both buttons */}
      <section id="top" aria-labelledby="hero-h" className="overflow-hidden bg-navy pt-[76px] text-pearl">
        <div className={`${WRAP} grid items-end gap-x-14 gap-y-12 pt-16 lg:grid-cols-[1fr_1.05fr] lg:pt-24`}>
          <div className="min-w-0 pb-4 lg:pb-24">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-gold">For DTF transfer shops</p>
            <h1
              id="hero-h"
              className="mt-4 text-[clamp(42px,5.2vw,66px)] font-bold leading-[1.03] tracking-[-0.025em] text-white text-balance"
            >
              Your customers build the gang sheet. You print it.
            </h1>
            <p className="mt-5 max-w-[540px] text-lg leading-relaxed text-[#B9C0CC]">
              A gang sheet builder on your own website. Customers upload their art, lay it out and pay. You get a
              print-ready file.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={FOUNDING_MAILTO} className={BTN_GOLD}>
                {FOUNDING_LABEL}
              </a>
              <a href={PRINTPIRE_DTF_URL} className={BTN_GHOST_DARK}>
                See it working on printpire.com
              </a>
            </div>
            <p className="mt-5 text-[15px] font-semibold text-pearl">
              10 founding spots. We set it up for you, free.
            </p>
          </div>

          {/* Images of success: a real store's DTF page, with the builder over it. */}
          <div className="relative min-w-0">
            <BrowserFrame
              src="/images/home/store-printpire-dtf.jpg"
              alt="Printpire's DTF transfers page, a real store that sells gang sheets with the DTF builder"
              width={1440}
              height={704}
              address="printpire.com/custom-dtf"
              priority
              className="lg:mr-16"
            />
            <figure className="relative -mt-6 ml-auto w-[78%] sm:-mt-12 lg:-mt-16">
              <BrowserFrame
                src="/images/home/builder-add-image.jpg"
                alt="The DTF builder's Add image screen: it sizes a design for an adult shirt and rates its print quality as sharp"
                width={916}
                height={776}
                address="DTF builder"
                className="rounded-b-none border-b-0"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* 2. STAKES */}
      <section aria-labelledby="stakes-h" className={`${WRAP} pt-20 pb-6`}>
        <h2 id="stakes-h" className={`${H2} max-w-[760px]`}>
          Still laying out sheets by hand?
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {STAKES.map((s) => (
            <li key={s} className={`${CARD} p-6 text-[17px] text-[#3D4655]`}>
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. VALUE */}
      <section id="products" aria-labelledby="value-h" className={`${WRAP} scroll-mt-24 pt-16 pb-10`}>
        <Eyebrow>With the DTF builder</Eyebrow>
        <h2 id="value-h" className={`${H2} max-w-[760px]`}>
          Orders show up ready to print.
        </h2>
        <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {VALUE.map(([title, body]) => (
            <li key={title} className="min-w-0 border-t-2 border-gold pt-4">
              <h3 className="text-[19px] font-bold leading-snug">{title}</h3>
              <p className={`mt-2 text-base ${MUTED}`}>{body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <a href={FOUNDING_MAILTO} className={BTN_GOLD}>
            {FOUNDING_LABEL}
          </a>
        </div>
      </section>

      {/* 4. GUIDE: empathy + competency */}
      <section
        aria-labelledby="guide-h"
        className={`${WRAP} grid items-center gap-x-16 gap-y-10 pt-16 pb-14 lg:grid-cols-2`}
      >
        <div className="min-w-0">
          <Eyebrow>Why us</Eyebrow>
          <h2 id="guide-h" className={H2_SM}>
            We run a print shop too.
          </h2>
          <p className={`mt-4 ${MUTED}`}>
            We built the builder for Printpire, our own shop, because we needed it. It runs there under
            Printpire&rsquo;s name and colors, the way it will run under yours.
          </p>
          <CheckList
            items={[
              "Live on printpire.com since June 2026",
              "Your brand, not ours",
              "We never contact your customers",
            ]}
          />
        </div>
        <div className="min-w-0">
          {/* What the shop sees: an order with its print file ready. */}
          <BrowserFrame
            src="/images/home/builder-order-print-file.jpg"
            alt="An order page in the dashboard with the print file, its versions and the customer editing lock"
            width={976}
            height={703}
            address="Your dashboard · Order"
          />
        </div>
      </section>

      {/* 5. PLAN */}
      <section aria-labelledby="plan-h" className={`${WRAP} py-14`}>
        <div className={`${CARD} rounded-3xl p-[clamp(28px,4vw,48px)]`}>
          <Eyebrow>How it works</Eyebrow>
          <h2 id="plan-h" className={H2_XS}>
            The founding setup, in three steps.
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {PLAN.map(([title, body], i) => (
              <li key={title} className="min-w-0">
                <span className="text-[15px] font-bold text-[#7A6420] tabular-nums">{i + 1}</span>
                <h3 className="mt-1 text-[19px] font-bold leading-snug">{title}</h3>
                <p className={`mt-2 text-base ${MUTED}`}>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. THE OFFER (stands in for the explanatory paragraph) */}
      <section id="dtf" aria-labelledby="offer-h" className={`${WRAP} scroll-mt-24 py-14`}>
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0 rounded-3xl bg-navy p-[clamp(28px,4vw,48px)] text-pearl">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-gold">Founding shop offer</p>
            <h2 id="offer-h" className={`${H2_XS} text-white`}>
              10 spots. Full setup, done for you.
            </h2>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
              <span className="text-[44px] font-bold leading-none text-white tabular-nums">$129</span>
              <span className="text-[#B9C0CC]">every 30 days</span>
            </p>
            <p className="mt-2 text-[15px] text-[#B9C0CC]">
              The Growth plan: 1,800 sq ft of gang sheets included, then 2% per order.
            </p>
            <CheckList items={OFFER} onDark />
            <div className="mt-8">
              <a href={FOUNDING_MAILTO} className={BTN_GOLD}>
                {FOUNDING_LABEL}
              </a>
            </div>
          </div>

          <div className="min-w-0 self-center">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#7A6420]">
              Which stores it works on
            </h3>
            <dl className="mt-4 flex flex-col">
              {STORES.map(([name, body]) => (
                <div key={name} className="border-b border-[#E5E2DA] py-4 first:pt-0">
                  <dt className="text-[17px] font-bold">{name}</dt>
                  <dd className={`mt-1 text-base ${MUTED}`}>{body}</dd>
                </div>
              ))}
            </dl>
            <Link href="/products/dtf-builder" className={`mt-6 inline-block ${TEXT_LINK} underline`}>
              See every feature and plan
            </Link>
          </div>
        </div>
      </section>

      {/* 7. TRY IT (the lead generator: the transitional ask) */}
      <section aria-labelledby="try-h" className={`${WRAP} py-14`}>
        <div className={`${CARD} flex flex-wrap items-center justify-between gap-x-12 gap-y-6 rounded-3xl p-[clamp(28px,4vw,48px)]`}>
          <div className="min-w-0 flex-[1_1_420px]">
            <h2 id="try-h" className={`${H2_XS} mt-0`}>
              Try it the way your customers would.
            </h2>
            <p className={`mt-3 ${MUTED}`}>
              Open the builder on printpire.com, add a picture and watch it build the sheet.
            </p>
          </div>
          <a href={PRINTPIRE_DTF_URL} className={BTN_GHOST_LIGHT}>
            See it working on printpire.com
          </a>
        </div>
      </section>

      {/* 8. JUNK DRAWER: other offers and About, kept short and out of the way */}
      <section id="about" aria-labelledby="about-h" className={`${WRAP} scroll-mt-24 pt-10 pb-20`}>
        <div className="grid gap-x-16 gap-y-6 border-t border-[#E5E2DA] pt-10 text-[15px] text-[#3D4655] md:grid-cols-2">
          <div id="websites" className="min-w-0 scroll-mt-24">
            <h2 className="text-[17px] font-bold text-navy">Not a DTF shop?</h2>
            <p className="mt-1.5">
              We also build websites for any kind of business.{" "}
              <Link href="/websites" className={`${TEXT_LINK} underline`}>
                See website packages
              </Link>
            </p>
          </div>
          <div className="min-w-0">
            <h2 id="about-h" className="text-[17px] font-bold text-navy">
              About Paxvio
            </h2>
            <p className="mt-1.5">
              Paxvio makes software and websites. It started inside Printpire, our custom print shop. Partners and
              investors: <strong className="text-navy">{EMAIL}</strong>
            </p>
          </div>
        </div>
      </section>

      {/* CLOSING: the controlling idea and the button, one last time */}
      <ClosingCta
        id="contact"
        title="Your customers build the gang sheet. You print it."
        body={
          <>
            10 founding spots. We set it up for you, free. Email{" "}
            <strong className="text-white">{EMAIL}</strong>.
          </>
        }
        actions={
          <>
            <a href={FOUNDING_MAILTO} className={BTN_GOLD}>
              {FOUNDING_LABEL}
            </a>
            <a href={PRINTPIRE_DTF_URL} className={BTN_GHOST_DARK}>
              See it working on printpire.com
            </a>
          </>
        }
      />
    </main>
  );
}
