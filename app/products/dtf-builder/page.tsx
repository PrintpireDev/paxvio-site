import { pageMetadata } from "@/lib/metadata";
import { EMAIL, MAILTO, SIGNUP_URL } from "@/components/nav-links";
import { BrowserFrame, Check, CheckList, Eyebrow, Pill } from "@/components/site/ui";
import { ClosingCta, PageHero } from "@/components/site/sections";
import {
  BTN_GHOST_DARK,
  BTN_GOLD,
  CARD,
  CARD_DARK,
  H2,
  H2_SM,
  H2_XS,
  H3,
  MUTED,
  MUTED_DARK,
  WRAP,
} from "@/components/site/styles";

/**
 * /products/dtf-builder: the money page (multi-page redesign, PAX-99, 2026-11-27).
 *
 * Every claim here was checked on 2026-11-27 against:
 *   - builder.paxvio.com/pricing (live): Free / Growth $129 / Pro $249 / Enterprise $699 per 30 days,
 *     paid plans "Email us and we set it up with you", billed every 30 days to a card.
 *     Free plan: 3% per order, at least $0.15 and at most $10.00, no card to start.
 *   - paxvio-builder origin/main 1de323f9 (features). NOT claimed because not true yet:
 *     fixing sideways phone photos (PAX-11 open), "three background removers" (PAX-76 in progress).
 *   - Shopify: PAX-69 is merged but switched off and its first store test is pending, so it is "In testing".
 * FAQ rule: answers only restate facts already on this page or in this comment. Never invent policies
 * (refunds, contract length, data export, cancellation) until Berlin writes them.
 * Copy rules: no em dashes in UI strings; Paxvio is described as software (not print-only, not AI-only).
 * Contact: hello@paxvio.com has no mailbox yet (PAX-107). Berlin will set up email before launch.
 */

export const metadata = pageMetadata({
  // Title leads with what DTF shops search for ("gang sheet builder"), not our product name.
  title: "Gang sheet builder for DTF shops | Paxvio",
  description:
    "A gang sheet builder for DTF shops that opens on your own store. Customers upload, fix and arrange their art, and you get a 300 DPI print file at the exact sheet size. Free plan, no card to start.",
  path: "/products/dtf-builder",
});

const STEPS: [string, string][] = [
  [
    "They upload",
    "Phone photos, small files, art with a background. The builder checks every picture and warns when it will print soft.",
  ],
  [
    "The builder fixes and arranges",
    "Remove the background, sharpen, clean up specks or fix the fade. Auto Build lays everything out, splits big orders across sheets and points out a cheaper sheet size.",
  ],
  [
    "You print",
    "Each order comes with a 300 DPI PNG at the exact sheet size, named and trimmed the way you set it. Download it and send it to the printer.",
  ],
];

/* DRAFT promise wording (PAX-108). Berlin approves the exact words before this ships: it is a commitment.
 * The first FAQ answer below restates these promises, so it changes with them. */
const PROMISES: [string, string][] = [
  ["Your brand, not ours", "The builder opens on your store, under your name. Your customers deal with you."],
  ["We never contact your customers", "Their names, emails and orders are yours. We do not market to them."],
  ["Your numbers stay private", "We never use your prices or orders for Printpire, our own print shop."],
];

const TOOLS: [string, string][] = [
  ["Remove background", "Cut the background out and choose the cleanest result."],
  ["Fix the fade", "Turns soft edges and gradients into a halftone that holds up on film."],
  ["Sharpen", "Crisps up soft art before it reaches the printer."],
  ["Specks clean-up", "Clears the stray pixels a background removal leaves behind."],
  ["Knockout", "Drops a color out of the design so the garment shows through."],
  ["Colors, Crop, Styles", "Adjust colors, trim to the part they want, and try a different look."],
  ["Text and numbers", "Names and jersey numbers, straight or arched."],
  ["Neck tags", "Brand, size and care labels, placed on the sheet with everything else."],
];

const PLANS: { name: string; price: string; body: string; free?: boolean }[] = [
  { name: "Free", price: "$0", body: "3% per order, at least $0.15 and at most $10.00. No card to start.", free: true },
  { name: "Growth", price: "$129", body: "1,800 sq ft included, then 2% per order. Staff builder included." },
  { name: "Pro", price: "$249", body: "5,000 sq ft included, then 1% per order. Staff builder included." },
  { name: "Enterprise", price: "$699", body: "No order fees, fair use up to 50,000 sq ft. Staff builder included." },
];

/* Every answer restates a fact already on this page (see the header comment). */
const FAQ: [string, string][] = [
  [
    "Who owns my customers and their data?",
    "You do. Their names, emails and orders are yours. We never contact your customers or market to them, and we never use your prices or orders for Printpire, our own print shop.",
  ],
  [
    "How does the free plan work?",
    "There is no monthly price. You pay 3% per order, at least $0.15 and at most $10.00. Fees count only the gang sheets in each order. Shipping, tax and your other products never count. No card to start.",
  ],
  [
    "How do I start a paid plan?",
    `Email us at ${EMAIL} and we set it up with you. Paid plans are billed every 30 days to a card.`,
  ],
  [
    "Which plan should I pick?",
    "Start free with a small fee per order. Move to a monthly plan when it costs you less. Every plan has the full builder for your customers.",
  ],
  [
    "Does it work with Shopify?",
    "A Shopify app is in testing. Today the builder opens right on your own store's product page, the way it runs on Printpire. Ask to be one of the first shops on Shopify.",
  ],
];

export default function DtfBuilderPage() {
  return (
    <main id="main-content" className="bg-off-white text-navy text-[17px] leading-[1.55]">
      {/* HERO */}
      <PageHero
        eyebrow="DTF builder · For DTF shops"
        titleId="dtf-hero-h"
        title="Your customers build the gang sheet. You print it."
        lede={
          <p>
            A gang sheet builder that opens on your own store. Customers upload their art, fix it and arrange it
            while the price updates. You get a 300 DPI print file at the exact sheet size. It is built and tested in
            a working print shop, on real orders.
          </p>
        }
        actions={
          <>
            <a href={SIGNUP_URL} className={BTN_GOLD}>
              Start free
            </a>
            <a href="#pricing" className={BTN_GHOST_DARK}>
              See pricing
            </a>
          </>
        }
        note="The free plan needs no card."
        aside={
          <BrowserFrame
            src="/images/home/builder-add-image.jpg"
            alt="The DTF builder's Add image screen: it sizes a design for an adult shirt and rates its print quality as sharp"
            width={916}
            height={776}
            address="DTF builder"
            priority
            className="mx-auto max-w-[560px] rounded-b-none border-b-0"
          />
        }
      />

      {/* HOW IT WORKS */}
      <section aria-labelledby="how-h" className={`${WRAP} pt-24 pb-10`}>
        <Eyebrow>How it works</Eyebrow>
        <h2 id="how-h" className={`${H2} max-w-[720px]`}>
          From their upload to your printer.
        </h2>
        <div className="mt-11 grid gap-5 md:grid-cols-3">
          {STEPS.map(([title, body], i) => (
            <div key={title} className={`${CARD} p-7`}>
              <p className="flex size-9 items-center justify-center rounded-[10px] bg-navy font-bold text-gold">
                {i + 1}
              </p>
              <h3 className={`mt-5 ${H3}`}>{title}</h3>
              <p className={`mt-2.5 ${MUTED}`}>{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROMISE (draft wording, PAX-108) */}
      <section aria-labelledby="promise-h" className={`${WRAP} py-14`}>
        <div
          className={`${CARD} grid gap-x-16 gap-y-8 rounded-3xl p-[clamp(28px,4vw,48px)] lg:grid-cols-[1fr_1.6fr]`}
        >
          <div className="min-w-0">
            <Eyebrow>Built to trust</Eyebrow>
            <h2 id="promise-h" className={H2_XS}>
              Yes, we run a print shop too. Your customers stay yours.
            </h2>
            <p className={`mt-3.5 ${MUTED}`}>
              We print with this builder every day, which is why it works. Here is what we promise every shop on it.
            </p>
          </div>
          <ul className="grid min-w-0 gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {PROMISES.map(([title, body]) => (
              <li
                key={title}
                className="flex gap-3.5 border-t border-[#EEEBE4] pt-4 first:border-t-0 first:pt-0 sm:border-t-0 sm:pt-0 lg:border-t lg:pt-4 lg:first:border-t-0 lg:first:pt-0"
              >
                <Check />
                <span>
                  <strong className="block text-navy">{title}</strong>
                  <span className={MUTED}>{body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PICTURE TOOLS */}
      <section aria-labelledby="tools-h" className={`${WRAP} py-14`}>
        <div className="rounded-3xl bg-navy p-[clamp(28px,4vw,56px)] text-pearl">
          <Eyebrow onDark>Picture tools</Eyebrow>
          <h2 id="tools-h" className={`${H2_SM} max-w-[680px] text-white`}>
            Built for the art customers actually send.
          </h2>
          <p className={`mt-3.5 max-w-[640px] ${MUTED_DARK}`}>
            Eight editing tools sit inside the builder, so customers fix their own files instead of emailing you about
            them.
          </p>
          <div className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.map(([name, body]) => (
              <div key={name} className={`${CARD_DARK} p-5`}>
                <h3 className="text-[17px] font-bold text-white">{name}</h3>
                <p className="mt-1.5 text-[15px] text-[#A7AFBD]">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUTO BUILD */}
      <section aria-labelledby="auto-h" className={`${WRAP} grid items-center gap-x-16 gap-y-10 py-14 lg:grid-cols-2`}>
        <div className="min-w-0">
          <Eyebrow>Auto Build</Eyebrow>
          <h2 id="auto-h" className={H2_SM}>
            Drop in a pile of designs. Get a full sheet back.
          </h2>
          <p className={`mt-4 ${MUTED}`}>
            Customers upload many designs at once and the builder arranges them. Big orders split across more sheets
            on their own, and the builder suggests a cheaper sheet size when one fits.
          </p>
          <CheckList
            items={[
              "Price updates live as they build",
              "Tight, Normal or Loose spacing between designs",
              "Works on a phone as well as a desktop",
            ]}
          />
        </div>
        <div className={`${CARD} min-w-0 rounded-[20px] p-[22px]`}>
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="font-bold">Sheet 1 of 2 · 22 × 48 in</span>
            <span className="rounded-full bg-navy px-3 py-1.5 font-bold text-white">$20.90</span>
          </div>
          <div
            aria-hidden="true"
            className="mt-4 grid auto-rows-[46px] grid-cols-6 gap-2 rounded-xl bg-[#F1EFEA] bg-[repeating-conic-gradient(#E7E4DD_0%_25%,#F1EFEA_0%_50%)] bg-[length:22px_22px] p-2.5"
          >
            {[
              ["col-span-3 row-span-2", "#C9A84C"],
              ["col-span-3", "#0A1628"],
              ["col-span-2", "#D97757"],
              ["col-span-1", "#5B7FA6"],
              ["col-span-2 row-span-2", "#5B7FA6"],
              ["col-span-2", "#0A1628"],
              ["col-span-2 row-span-2", "#E8C9A0"],
              ["col-span-2", "#C9A84C"],
              ["col-span-1", "#D97757"],
              ["col-span-1", "#0A1628"],
              ["col-span-3", "#8FA86B"],
              ["col-span-1", "#C9A84C"],
            ].map(([span, color], i) => (
              <div key={i} className={`${span} rounded-lg`} style={{ background: color }} />
            ))}
          </div>
          <p className="mt-3.5 text-[13px] text-[#5B6472]">
            Illustration. $20.90 for a 22 × 48 in sheet is the price every new shop starts with, and you can change
            it.
          </p>
        </div>
      </section>

      {/* PRINT FILES */}
      <section aria-labelledby="files-h" className={`${WRAP} grid items-center gap-x-16 gap-y-10 py-14 lg:grid-cols-2`}>
        <div className="order-2 min-w-0 lg:order-1">
          <BrowserFrame
            src="/images/home/builder-order-print-file.jpg"
            alt="An order page in the dashboard with the print file, its versions and the customer editing lock"
            width={976}
            height={703}
            address="Dashboard · Order"
          />
        </div>
        <div className="order-1 min-w-0 lg:order-2">
          <Eyebrow>Print files</Eyebrow>
          <h2 id="files-h" className={H2_SM}>
            The file you print is the file they approved.
          </h2>
          <p className={`mt-4 ${MUTED}`}>
            Every order makes a 300 DPI PNG at the exact sheet size. Set how files are named and trimmed, and whether
            an order label prints on the sheet.
          </p>
          <CheckList
            items={[
              "Customers can edit after ordering, within the size they paid for",
              "Editing locks once you download the print file",
              "Every version is kept, so you can go back to an earlier one",
            ]}
          />
        </div>
      </section>

      {/* DASHBOARD */}
      <section aria-labelledby="dash-h" className={`${WRAP} grid items-center gap-x-16 gap-y-10 py-14 lg:grid-cols-2`}>
        <div className="min-w-0">
          <Eyebrow>Your dashboard</Eyebrow>
          <h2 id="dash-h" className={H2_SM}>
            Run the whole gang sheet side of the shop from one place.
          </h2>
          <p className={`mt-4 ${MUTED}`}>
            Orders, sheet sizes and prices, your own designs for customers to browse, exports and analytics. Build
            sheets yourself with the staff builder when a customer calls in an order.
          </p>
          <CheckList
            items={[
              "Price by sheet size or by length",
              "See abandoned and unpaid builds, not just orders",
              "Show your designs on a garment with See it on",
            ]}
          />
        </div>
        <div className="min-w-0">
          <BrowserFrame
            src="/images/home/builder-dashboard.jpg"
            alt="The DTF builder dashboard with the staff builder open on a 22 by 24 inch sheet"
            width={1280}
            height={530}
            address="Dashboard · Staff builder"
          />
        </div>
      </section>

      {/* WHERE IT RUNS */}
      <section aria-labelledby="stores-h" className={`${WRAP} py-14`}>
        <Eyebrow>Where it runs</Eyebrow>
        <h2 id="stores-h" className={H2_SM}>
          It opens on your store, under your name.
        </h2>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          <div className={`${CARD} flex flex-col gap-2.5 p-7`}>
            <Pill tone="live">Live</Pill>
            <h3 className="mt-1.5 text-[21px] font-bold">Your own store</h3>
            <p className={MUTED}>The builder opens right on your product page. That is how it runs on Printpire today.</p>
          </div>
          <div className={`${CARD} flex flex-col gap-2.5 p-7`}>
            <Pill tone="warm">In testing</Pill>
            <h3 className="mt-1.5 text-[21px] font-bold">Shopify</h3>
            <p className={MUTED}>
              A Shopify app with orders, prices and local pickup in your Shopify admin. Ask to be one of the first
              shops on it.
            </p>
          </div>
          <div className={`${CARD} flex flex-col gap-2.5 p-7`}>
            <Pill tone="neutral">Ask us</Pill>
            <h3 className="mt-1.5 text-[21px] font-bold">Something else</h3>
            <p className={MUTED}>On another platform? Tell us which one. Shops that need it decide what we build next.</p>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" aria-labelledby="pricing-h" className="mt-14 scroll-mt-16 bg-navy text-pearl">
        <div className={`${WRAP} py-24`}>
          <Eyebrow onDark>DTF builder pricing</Eyebrow>
          <h2 id="pricing-h" className={`${H2} text-white`}>
            Pay for what you print.
          </h2>
          <p className={`mt-3.5 max-w-[640px] ${MUTED_DARK}`}>
            Start free with a small fee per order. Move to a monthly plan when it costs you less. Every plan has the
            full builder for your customers.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                data-plan={plan.name}
                className="flex flex-col gap-3.5 rounded-[18px] border border-[#22324B] bg-[#0E1D33] p-[26px]"
              >
                <h3 className="text-[19px] font-bold text-white">{plan.name}</h3>
                <p className="text-white">
                  <span className="text-[40px] font-bold tracking-[-0.02em] tabular-nums">{plan.price}</span>
                  <span className="text-[#A7AFBD]"> / 30 days</span>
                </p>
                <p className={`text-[15px] ${MUTED_DARK}`}>{plan.body}</p>
                {plan.free ? (
                  <a
                    href={SIGNUP_URL}
                    className="mt-auto rounded-xl bg-gold px-[18px] py-[13px] text-center font-bold text-navy transition-colors hover:bg-light-gold"
                  >
                    Start free
                  </a>
                ) : (
                  <a
                    href={MAILTO}
                    className="mt-auto rounded-xl border border-[#3A4A63] px-[18px] py-[13px] text-center font-bold text-pearl transition-colors hover:border-gold"
                  >
                    Email us to set it up
                  </a>
                )}
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-[820px] text-sm text-[#A7AFBD]">
            Billed every 30 days to a card. Fees count only the gang sheets in each order. Shipping, tax and your
            other products never count, and a refund lowers the fee.{" "}
            <a href="https://builder.paxvio.com/pricing" className="text-pearl underline underline-offset-4">
              See the full pricing details
            </a>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className={`${WRAP} py-24`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.8fr]">
          <div className="min-w-0">
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-h" className={H2_SM}>
              Before you start.
            </h2>
          </div>
          <dl className="flex min-w-0 flex-col">
            {FAQ.map(([q, a], i) => (
              <div key={q} className={`py-5 ${i > 0 ? "border-t border-[#E5E2DA]" : "pt-0"}`}>
                <dt className="text-[19px] font-bold leading-snug">{q}</dt>
                <dd className={`mt-2 ${MUTED}`}>{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <ClosingCta
        id="start"
        title="Put the builder on your store."
        body={
          <>
            Start free. The free plan needs no card. For a monthly plan, email{" "}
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
