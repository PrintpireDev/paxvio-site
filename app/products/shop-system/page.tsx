import { pageMetadata } from "@/lib/metadata";
import { MAILTO } from "@/components/nav-links";
import { CheckList, Eyebrow, Pill } from "@/components/site/ui";
import { ClosingCta, PageHero } from "@/components/site/sections";
import { BTN_GOLD, H2_SM, WRAP } from "@/components/site/styles";

/**
 * /products/shop-system: the system that runs Printpire (multi-page redesign, PAX-99, 2026-11-27).
 * Not for sale yet. The page exists so a business that wants it can tell us.
 * Copy is the fact-checked "system that runs our shop" section from the one-page design (2026-11-27).
 * Do not add pricing, timelines or a signup: there is no offer to buy.
 * Copy rules: no em dashes in UI strings. Contact: hello@paxvio.com has no mailbox yet (PAX-107).
 */

export const metadata = pageMetadata({
  title: "Shop system | Paxvio",
  description:
    "The system that runs Printpire every day: quotes customers pay online, proofs they approve, an AI assistant with its own ticket system, and customer records. Not for sale yet. Tell us if you want it.",
  path: "/products/shop-system",
});

const ORDER_FLOW: [string, string][] = [
  ["Question", "Piper answers and opens a ticket"],
  ["Quote", "priced and sent to the customer"],
  ["Payment", "paid online from the quote"],
  ["Proof", "approved before it prints"],
  ["Order", "tracked, with email and text updates"],
];

export default function ShopSystemPage() {
  return (
    <main id="main-content" className="bg-off-white text-navy text-[17px] leading-[1.55]">
      <PageHero
        eyebrow="In our shop today"
        titleId="system-hero-h"
        title="The system that runs Printpire."
        lede={
          <p>
            Before we sell a tool, it runs our own business. This is what Printpire uses every day to answer, quote
            and deliver.
          </p>
        }
        note={
          <span className="inline-flex flex-wrap items-center gap-2.5">
            <Pill tone="neutral">By request</Pill>
            <span>Not for sale yet.</span>
          </span>
        }
      />

      <section aria-labelledby="system-h" className={`${WRAP} grid items-center gap-x-16 gap-y-10 py-24 lg:grid-cols-2`}>
        <div className="min-w-0">
          <Eyebrow>What it does</Eyebrow>
          <h2 id="system-h" className={H2_SM}>
            From the first question to the finished order.
          </h2>
          <CheckList
            items={[
              "Quotes customers can review and pay online",
              "Proofs customers approve before anything prints",
              "Piper, an AI assistant for customer questions, with its own ticket system",
              "Customer records, email and text messages, orders and analytics",
            ]}
          />
        </div>
        <div className="min-w-0 rounded-[20px] bg-navy p-7 text-pearl">
          <Eyebrow onDark>One order at Printpire</Eyebrow>
          <ol className="mt-4 flex flex-col gap-2.5">
            {ORDER_FLOW.map(([step, detail], i) => (
              <li
                key={step}
                className="flex items-center gap-3.5 rounded-xl border border-[#22324B] bg-[#0E1D33] px-4 py-3.5"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-gold text-sm font-bold text-navy">
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <strong className="text-white">{step}</strong>
                  <span className="text-[#A7AFBD]"> · {detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta
        id="start"
        title="Want it for your business?"
        body="It is not for sale yet. If you want it for your business, tell us. The businesses that ask decide what we open up next."
        actions={
          <a href={MAILTO} className={BTN_GOLD}>
            Tell us what you need
          </a>
        }
      />
    </main>
  );
}
