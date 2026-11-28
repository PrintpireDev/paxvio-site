"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { CONTACT_LINK, NAV_LINKS, LOGIN_URL, LOGIN_LABEL, headerCta } from "@/components/nav-links";
import { PRODUCTS } from "@/lib/products";
import { ExternalIcon, Pill, SmartLink } from "@/components/site/ui";

/**
 * Phone and tablet menu: a sheet under the header that fills the screen. Products are listed open (no
 * nested accordion, one tap to any page) and the gold button sits at the bottom: "Start free", or
 * "Tell us about your business" on /websites (headerCta, same rule as the desktop header). Contact is
 * listed here as well as in the footer, since the header has no room for it. Escape closes it.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const cta = headerCta(usePathname());

  useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    // The sheet covers the page, so the page under it should not scroll.
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    // Move focus into the sheet itself, not onto its first link: on iPhone a focused link draws the gold
    // focus ring on "DTF builder" and reads as a selected item. Keyboard users Tab from here to the links.
    menuRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", handleEscape);
      root.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <div className="-mr-2 lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen(!open)}
        className="flex size-11 items-center justify-center text-pearl"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <nav
          ref={menuRef}
          id="mobile-menu"
          aria-label="Mobile navigation"
          tabIndex={-1}
          className="absolute outline-none inset-x-0 top-full flex h-[calc(100dvh-76px)] flex-col overflow-y-auto border-t border-white/[0.06] bg-deep-space px-6 pt-5 pb-[max(24px,env(safe-area-inset-bottom))]"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#A7AFBD]">Products</p>
          <ul className="mt-1 flex flex-col">
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <SmartLink
                  href={p.href}
                  onClick={close}
                  className="flex min-h-12 items-center justify-between gap-3 py-2.5 transition-colors hover:text-gold"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-base font-semibold text-pearl">
                      {p.name}
                      {p.external ? (
                        <>
                          <ExternalIcon className="text-[#A7AFBD]" />
                          <span className="sr-only">(opens {p.href.replace(/^https?:\/\//, "")})</span>
                        </>
                      ) : null}
                    </span>
                    <span className="block text-sm text-[#A7AFBD]">{p.line}</span>
                  </span>
                  {p.tone !== "live" ? (
                    <Pill tone={p.tone} small>
                      {p.status}
                    </Pill>
                  ) : null}
                </SmartLink>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex flex-col border-t border-white/[0.08] pt-3">
            {[...NAV_LINKS, CONTACT_LINK].map((link) => (
              <SmartLink
                key={link.href}
                href={link.href}
                onClick={close}
                className="flex min-h-12 items-center text-base font-semibold text-pearl transition-colors hover:text-gold"
              >
                {link.label}
              </SmartLink>
            ))}
            <a
              href={LOGIN_URL}
              className="flex min-h-12 items-center text-base font-semibold text-pearl transition-colors hover:text-gold"
            >
              {LOGIN_LABEL}
            </a>
          </div>

          <div className="mt-auto shrink-0 pt-6">
            <a
              href={cta.href}
              className="flex min-h-12 items-center justify-center rounded-xl bg-gold px-5 py-3 text-center text-base font-bold text-navy transition-colors hover:bg-light-gold"
            >
              {cta.label}
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}
