import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Tone } from "@/lib/products";

/* Shared building blocks for every paxvio.com page (moved out of app/page.tsx, PAX-99, 2026-11-27). */

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={`text-[13px] font-bold uppercase tracking-[0.08em] ${onDark ? "text-gold" : "text-[#7A6420]"}`}
    >
      {children}
    </p>
  );
}

export function Check({ onDark = false }: { onDark?: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`mt-[3px] shrink-0 ${onDark ? "text-gold" : "text-[#7A6420]"}`}
    >
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export function CheckList({ items, onDark = false }: { items: string[]; onDark?: boolean }) {
  return (
    <ul className="mt-6 flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Check onDark={onDark} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export const PILL: Record<Tone, string> = {
  live: "bg-[#E3F1E6] text-[#1E5B2E]",
  warm: "bg-[#F6EBCF] text-[#6B5518]",
  neutral: "bg-[#EAEDF2] text-[#3D4655]",
};

export function Pill({ tone, children, small = false }: { tone: Tone; children: ReactNode; small?: boolean }) {
  return (
    <span
      className={`inline-block shrink-0 self-start whitespace-nowrap rounded-full font-bold ${PILL[tone]} ${
        small ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-[13px]"
      }`}
    >
      {children}
    </span>
  );
}

/** A screenshot dressed as a browser window, used for sites we built and for product screens. */
export function BrowserFrame({
  src,
  alt,
  width,
  height,
  address,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  address?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-[0_24px_60px_rgba(6,13,24,0.28)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-black/[0.06] bg-[#F1EFEA] px-3.5 py-2.5">
        <span className="size-2.5 rounded-full bg-[#E0675B]" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-[#E3B341]" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-[#5FB35A]" aria-hidden="true" />
        {address ? (
          <span className="ml-2 min-w-0 truncate rounded-md bg-white px-2.5 py-0.5 text-xs text-[#4A5263]">
            {address}
          </span>
        ) : null}
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes="(min-width: 1024px) 600px, 100vw"
        className="block h-auto w-full"
      />
    </div>
  );
}

/** next/link for paths on this site, a plain <a> for full URLs and mailto links. */
export function SmartLink({
  href,
  className,
  children,
  onClick,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  );
}

/** Small "leaves this site" arrow for links to another domain. */
export function ExternalIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
