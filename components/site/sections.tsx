import type { ReactNode } from "react";
import { BrowserFrame, Eyebrow } from "@/components/site/ui";
import { H1, H2, MUTED_DARK, WRAP } from "@/components/site/styles";

/* Section shells shared by more than one page (PAX-99, 2026-11-27). */

/**
 * The navy hero at the top of an inner page. `pt-[76px]` clears the fixed header.
 * `aside` sits beside the text on large screens; `children` render full width under it.
 */
export function PageHero({
  eyebrow,
  title,
  titleId,
  lede,
  actions,
  note,
  aside,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  titleId?: string;
  lede: ReactNode;
  actions?: ReactNode;
  note?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby={titleId} className="overflow-hidden bg-navy pt-[76px] text-pearl">
      <div
        className={`${WRAP} grid gap-x-14 gap-y-12 pt-16 lg:pt-24 ${
          aside ? "items-end lg:grid-cols-[1fr_1.05fr]" : ""
        } ${aside || children ? "" : "pb-20 lg:pb-24"}`}
      >
        <div className={`min-w-0 ${aside ? "pb-4 lg:pb-24" : ""}`}>
          <Eyebrow onDark>{eyebrow}</Eyebrow>
          <h1 id={titleId} className={`mt-4 ${H1} ${aside ? "" : "max-w-[860px]"}`}>
            {title}
          </h1>
          <div className={`mt-5 max-w-[600px] text-lg leading-relaxed ${MUTED_DARK}`}>{lede}</div>
          {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          {note ? <p className="mt-4 text-sm text-[#A7AFBD]">{note}</p> : null}
        </div>
        {aside ? <div className="relative min-w-0">{aside}</div> : null}
      </div>
      {children}
    </section>
  );
}

/** The navy closing band with a call to action. */
export function ClosingCta({
  id,
  title,
  body,
  actions,
}: {
  id?: string;
  title: string;
  body: ReactNode;
  actions: ReactNode;
}) {
  const headingId = `${id ?? "cta"}-h`;
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-16 bg-navy text-pearl">
      <div className={`${WRAP} flex flex-wrap items-center justify-between gap-7 py-[88px]`}>
        <div className="min-w-0 flex-[1_1_420px]">
          <h2 id={headingId} className={`${H2} mt-0 text-white`}>
            {title}
          </h2>
          <p className={`mt-3.5 ${MUTED_DARK}`}>{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">{actions}</div>
      </div>
    </section>
  );
}

/** The two real sites we built. Used on the home page teaser and on /websites. */
const WORK = [
  {
    name: "Printpire",
    caption: "our custom print shop, with online ordering and quotes",
    // Cropped to the top 1440x720 (2026-11-27): the full screenshot showed Printpire's "Brands we've worked
    // with" logo row (Amazon, Tiffany, Bacardi...), which on paxvio.com would read as Paxvio's customers.
    src: "/images/home/work-printpire.jpg",
    alt: "The printpire.com home page",
    width: 1440,
    height: 720,
    address: "printpire.com",
    url: "https://www.printpire.com",
  },
  {
    name: "Inspotique",
    caption: "a clothing boutique store we built on Shopify",
    // Cropped to the top 1280x640 (2026-11-27) so it matches the Printpire shot's 2:1 frame and the two
    // captions line up. Only blank space and the edge of a dark band were below the hero photo.
    src: "/images/home/work-inspotique.jpg",
    alt: "The Inspotique home page",
    width: 1280,
    height: 640,
    address: "inspotique.com",
    url: "https://inspotique.com/",
  },
] as const;

/** `priority` preloads the first screenshot: pass it where the showcase is the first thing on screen (/websites). */
export function WorkShowcase({
  onDark = false,
  className = "",
  priority = false,
}: {
  onDark?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`grid gap-8 md:grid-cols-2 ${className}`}>
      {WORK.map((site, i) => (
        <figure key={site.name} className="min-w-0">
          <BrowserFrame
            priority={priority && i === 0}
            src={site.src}
            alt={site.alt}
            width={site.width}
            height={site.height}
            address={site.address}
          />
          <figcaption className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2">
            <span>
              <strong className={onDark ? "text-white" : ""}>{site.name}</strong>
              <span className={onDark ? "text-[#A7AFBD]" : "text-[#4A5263]"}> · {site.caption}</span>
            </span>
            <a
              href={site.url}
              className={`text-sm font-bold underline-offset-4 hover:underline ${onDark ? "text-pearl" : ""}`}
            >
              Visit the site
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
