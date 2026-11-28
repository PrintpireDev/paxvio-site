"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { ExternalIcon, Pill, SmartLink } from "@/components/site/ui";

/**
 * The header "Products" menu (desktop). A disclosure: a real <button> with aria-expanded that shows a
 * list of links. Works by mouse, touch and keyboard: Enter/Space toggles, ArrowDown opens and focuses the
 * first product, Escape closes and returns focus to the button, tabbing out or tapping outside closes it.
 * No hover-to-open: on touch screens hover and tap fight each other.
 */
export function ProductsMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const focusFirst = useRef(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    if (focusFirst.current) {
      focusFirst.current = false;
      panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        // Keyboard users tabbing past the last product close the menu. A pointer click elsewhere is
        // handled by the pointerdown listener (relatedTarget is null for those).
        const next = e.relatedTarget as Node | null;
        if (next && !rootRef.current?.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            focusFirst.current = true;
            if (open) panelRef.current?.querySelector<HTMLElement>("a")?.focus();
            else setOpen(true);
          }
        }}
        className={`inline-flex items-center gap-1.5 text-[15px] transition-colors duration-300 hover:text-gold ${
          open ? "text-gold" : "text-pearl/80"
        }`}
      >
        Products
        <ChevronDown
          aria-hidden="true"
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        className="absolute left-1/2 top-full mt-4 w-[340px] -translate-x-1/2 rounded-[14px] border border-[#22324B] bg-navy p-2 shadow-[0_24px_60px_rgba(6,13,24,0.5)]"
      >
        <ul className="flex flex-col">
          {PRODUCTS.map((p) => (
            <li key={p.slug}>
              <SmartLink
                href={p.href}
                onClick={() => setOpen(false)}
                className="flex items-start justify-between gap-3 rounded-[10px] px-3.5 py-3 transition-colors hover:bg-white/[0.06]"
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-[15px] font-bold text-white">
                    {p.name}
                    {p.external ? (
                      <>
                        <ExternalIcon className="text-[#A7AFBD]" />
                        <span className="sr-only">(opens {p.href.replace(/^https?:\/\//, "")})</span>
                      </>
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-sm text-[#A7AFBD]">{p.line}</span>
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
      </div>
    </div>
  );
}
