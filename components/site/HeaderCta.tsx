"use client";

import { usePathname } from "next/navigation";
import { headerCta } from "@/components/nav-links";

/**
 * The gold button at the right of the desktop header. Its own client component so SiteHeader stays a
 * server component: only this button needs the current path (see headerCta in nav-links.ts).
 */
export function HeaderCta() {
  const { label, href } = headerCta(usePathname());
  return (
    <a
      href={href}
      className="ml-1 whitespace-nowrap px-5 py-2.5 text-[15px] font-bold text-navy bg-gold rounded-lg hover:bg-light-gold transition-colors duration-300"
    >
      {label}
    </a>
  );
}
