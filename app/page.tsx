import Link from "next/link";
import { OFFERS } from "@/lib/products";
import { pageMetadata } from "@/lib/metadata";
import { EMAIL, MAILTO, SIGNUP_URL } from "@/components/nav-links";
import { BrowserFrame, CheckList, Eyebrow, ExternalIcon, Pill, SmartLink } from "@/components/site/ui";
import { ClosingCta, WorkShowcase } from "@/components/site/sections";
import {
  BTN_GHOST_DARK,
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
 * paxvio.com home page: the front door (multi-page redesign, PAX-99, 2026-11-27).
 * Its job: say what Paxvio is in ten seconds, prove it is real, and send each visitor to their page.
 * The detail lives on /products/dtf-builder, /websites and /products/shop-system.
 *
 * Every claim on this site was checked on 2026-11-27 against:
 *   - builder.paxvio.com/pricing (live): Free / Growth $129 / Pro $249 / Enterprise $699 per 30 days,
 *     paid plans "Email us and we set it up with you", billed every 30 days to a card.
 *   - paxvio-builder origin/main 1de323f9 (features). NOT claimed because not true yet:
 *     fixing sideways phone photos (PAX-11 open), "three background removers" (PAX-76 in progress).
 *   - Website packages: owner-approved 2026-11-27 (founder-os brain/research-websites-2026-11/08-pricing-rules.md,
 *     printpire-store src/lib/websites/pricing-config.ts).
 * Copy rules: no em dashes in UI strings; Paxvio is described as software (not print-only, not AI-only).
 * Not claimed (not verified): that The 8th Corner runs on Paxvio, or "Paxvio companies" (Paxvio Inc. is not
 * incorporated yet). No customer counts, logos or testimonials: there are no outside customers yet.
 * Contact: hello@paxvio.com has no mailbox yet (PAX-107). Berlin will set up email before launch.
 *
 * Kept ids: #products, #about, #contact, and #dtf / #websites on the teasers so old links still land.
 */

export const metadata = pageMetadata({
  // The home page keeps the brand-first title the layout already used.
  title: "Paxvio | Software that runs real businesses",
  description:
    "We build software that runs real businesses, starting with the DTF builder for print shops, and we design and build websites for businesses of any kind. We run our own on it first.",
  path: "/",
});

/* Typed by hand from the builder's git history, newest first. It has gaps (nothing listed between Oct 21 and
 * Nov 15), so the copy around it must not promise a pace like "every week" (Fable review, 2026-11-27). */
const SHIPPED: [string, string][] = [
  ["Nov 24", "A clearer pricing page: pay per order, or a monthly price with square feet included"],
  ["Nov 23", "Text and neck tags join Auto Build"],
  ["Nov 19", "Arched text for names and team lettering"],
  ["Nov 18", "The full builder on a phone"],
  ["Nov 16", "Customer edits after ordering, print settings and print-file versions"],
  ["Nov 15", "Store designs customers can browse, with See it on"],
  ["Oct 21", "Rebuilt editor with picture checks and eight editing tools"],
];

export default function Home() {
  return (
    <main id="main-content" className="bg-off-white text-navy text-[17px] leading-[1.55]">
      {/* HERO */}
      <section id="top" aria-labelledby="hero-h" className="overflow-hidden bg-navy pt-[76px] text-pearl">
        <div className={`${WRAP} grid items-end gap-x-14 gap-y-12 pt-16 lg:grid-cols-[1fr_1.05fr] lg:pt-24`}>
          <div className="min-w-0 pb-4 lg:pb-24">
            <h1
              id="hero-h"
              className="text-[clamp(42px,5.2vw,66px)] font-bold leading-[1.03] tracking-[-0.025em] text-white text-balance"
            >
              We build software that runs real businesses.
            </h1>
            <p className="mt-5 text-[22px] font-medium text-gold">We run our own on it first.</p>
            <p className="mt-4 max-w-[540px] text-lg leading-relaxed text-[#B9C0CC]">
              We make our own products, starting with the DTF builder for print shops. We also design and build
              websites for businesses of any kind.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products/dtf-builder" className={BTN_GOLD}>
                See the DTF builder
              </Link>
              <Link href="/websites" className={BTN_GHOST_DARK}>
                Get a website
              </Link>
            </div>
            <p className="mt-4 text-sm text-[#A7AFBD]">The DTF builder has a free plan. No card to start.</p>
          </div>

          {/* Two real things we made: a website we built, and the product in use. */}
          <div className="relative min-w-0">
            <BrowserFrame
              src="/images/home/work-printpire.jpg"
              alt="printpire.com, the website we built for our own print shop"
              width={1440}
              height={720}
              address="printpire.com"
              priority
              className="lg:mr-16"
            />
            {/* Overlap was -mt-16 / sm:-mt-24 / lg:-mt-32 while the Printpire shot was 1440x900. Cropping it to
                1440x720 (logo row removed) made that frame shorter, so the same overlap covered Printpire's
                headline. Smaller overlap keeps the same part of the Printpire page in view. */}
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

      {/* PROOF STRIP */}
      <section aria-label="How we work" className="border-b border-[#E5E2DA] bg-white">
        <div className={`${WRAP} flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 py-5 text-center`}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7A6420"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 21h18" />
            <path d="M5 21V8l7-5 7 5v13" />
            <path d="M9 21v-6h6v6" />
          </svg>
          <p className="text-base text-[#3D4655]">
            We operate what we build. <strong className="text-navy">Printpire</strong>, our print shop, runs on our
            own software and website every day.
          </p>
        </div>
      </section>

      {/* WHAT WE MAKE */}
      <section id="products" aria-labelledby="products-h" className={`${WRAP} scroll-mt-24 pt-24 pb-10`}>
        <Eyebrow>What we make</Eyebrow>
        <h2 id="products-h" className={`${H2} max-w-[720px]`}>
          Software, apps and websites.
        </h2>
        <p className={`mt-3.5 max-w-[620px] ${MUTED}`}>
          What is live today, and what runs our own shop while we get it ready for yours.
        </p>
        <div className="mt-10 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {OFFERS.map((o) => (
            <div key={o.slug} className={`${CARD} flex flex-col gap-3 p-[26px]`}>
              <Pill tone={o.tone}>{o.status}</Pill>
              <h3 className="mt-1 text-[21px] font-bold leading-tight">{o.name}</h3>
              <p className={`text-base ${MUTED}`}>{o.body}</p>
              <SmartLink href={o.href} className={`mt-auto inline-flex items-center gap-1.5 pt-2 ${TEXT_LINK}`}>
                {o.cta}
                {o.external ? <ExternalIcon /> : null}
              </SmartLink>
            </div>
          ))}
        </div>
      </section>

      {/* DTF BUILDER TEASER (id kept so old /#dtf links land here) */}
      <section
        id="dtf"
        aria-labelledby="dtf-h"
        className={`${WRAP} scroll-mt-24 grid items-center gap-x-16 gap-y-10 pt-16 pb-14 lg:grid-cols-2`}
      >
        <div className="min-w-0">
          <Eyebrow>First product · DTF builder</Eyebrow>
          <h2 id="dtf-h" className={H2_SM}>
            Your customers build the gang sheet. You print it.
          </h2>
          <p className={`mt-4 ${MUTED}`}>
            A gang sheet builder that opens on your own store. It is built and tested in a working print shop, on
            real orders.
          </p>
          <CheckList
            items={[
              "Customers upload, fix and arrange their art while the price updates",
              "Every order comes with a 300 DPI print file at the exact sheet size",
              "A free plan with a small fee per order. No card to start",
            ]}
          />
          <Link href="/products/dtf-builder" className={`mt-7 inline-block ${TEXT_LINK} underline`}>
            See the DTF builder
          </Link>
        </div>
        <div className="min-w-0">
          <BrowserFrame
            src="/images/home/builder-order-print-file.jpg"
            alt="An order page in the dashboard with the print file, its versions and the customer editing lock"
            width={976}
            height={703}
            address="Dashboard · Order"
          />
        </div>
      </section>

      {/* WEBSITES TEASER (id kept so old /#websites links land here) */}
      <section id="websites" aria-labelledby="web-h" className={`${WRAP} scroll-mt-24 py-14`}>
        <div className="border-t border-[#E5E2DA] pt-16">
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="min-w-0">
              <Eyebrow>Websites</Eyebrow>
              <h2 id="web-h" className={H2_SM}>
                We build websites for businesses.
              </h2>
            </div>
            <p className={`min-w-0 ${MUTED}`}>
              Any kind of business, anywhere. We plan it with you over a phone or video call, design it, build it
              and look after it once it is live. This site is one we built, and so are these.
            </p>
          </div>
          <WorkShowcase className="mt-10" />
          <Link href="/websites" className={`mt-8 inline-block ${TEXT_LINK} underline`}>
            See website packages and prices
          </Link>
        </div>
      </section>

      {/* SHIPPED LATELY */}
      <section aria-labelledby="new-h" className={`${WRAP} py-14`}>
        <div className={`${CARD} flex flex-wrap gap-x-16 gap-y-8 rounded-3xl p-[clamp(28px,4vw,48px)]`}>
          <div className="min-w-0 flex-[1_1_280px]">
            <Eyebrow>Changelog</Eyebrow>
            <h2 id="new-h" className={H2_XS}>
              What we shipped lately
            </h2>
            <p className={`mt-3.5 ${MUTED}`}>Recent changes to the DTF builder.</p>
          </div>
          <ol className="flex min-w-0 flex-[2_1_460px] flex-col">
            {SHIPPED.map(([date, text], i) => (
              <li
                key={date}
                className={`flex gap-5 py-3.5 ${i < SHIPPED.length - 1 ? "border-b border-[#EEEBE4]" : ""}`}
              >
                <span className="w-[72px] shrink-0 text-[15px] font-bold text-[#7A6420] tabular-nums">{date}</span>
                <span className="min-w-0">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" aria-labelledby="about-h" className={`${WRAP} scroll-mt-24 pt-14 pb-24`}>
        <div className="flex flex-wrap gap-x-16 gap-y-6 border-t border-[#E5E2DA] pt-14">
          <h2
            id="about-h"
            className="flex-[1_1_300px] text-[clamp(28px,3vw,40px)] font-bold leading-[1.12] tracking-[-0.015em] text-balance"
          >
            We operate what we build.
          </h2>
          <div className="flex min-w-0 flex-[2_1_460px] flex-col gap-3.5 text-[#3D4655]">
            <p>
              Paxvio is a software company. It started inside Printpire, our custom print shop, where we built the
              tools we could not find. Every product on this page runs on our own work first.
            </p>
            <p>Pax means peace and trust. Vio means the way forward. We only ship what we would use ourselves.</p>
            <p className="text-[15px]">
              Partners and investors: write to <strong className="text-navy">{EMAIL}</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <ClosingCta
        id="contact"
        title="Start with the DTF builder, or tell us what you need."
        body={
          <>
            The free plan needs no card. For a monthly plan, a website or anything else, email{" "}
            <strong className="text-white">{EMAIL}</strong>.
          </>
        }
        actions={
          <>
            <a href={SIGNUP_URL} className={BTN_GOLD}>
              Start free
            </a>
            <a href={MAILTO} className={BTN_GHOST_DARK}>
              Email us
            </a>
          </>
        }
      />
    </main>
  );
}
