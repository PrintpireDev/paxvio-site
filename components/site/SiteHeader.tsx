import Link from "next/link";
import { MobileMenu } from "@/components/MobileMenu";
import { PaxvioLogo } from "@/components/PaxvioLogo";
import { HeaderCta } from "@/components/site/HeaderCta";
import { ProductsMenu } from "@/components/site/ProductsMenu";
import { NAV_LINKS, LOGIN_URL, LOGIN_LABEL } from "@/components/nav-links";

const NAV_LINK = "text-pearl/80 text-[15px] hover:text-gold transition-colors duration-300";

/**
 * Fixed site header: logo, Products menu, Websites, About, Builder log in, and the gold button
 * ("Start free", or "Tell us about your business" on /websites: HeaderCta). 76px tall.
 */
export function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-deep-space/85 backdrop-blur-md border-b border-white/[0.06]">
      <Link href="/" aria-label="Paxvio home" className="flex items-center group">
        <PaxvioLogo height={26} className="transition-transform duration-300 group-hover:scale-105" />
      </Link>
      <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
        <ProductsMenu />
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href} className={NAV_LINK}>
            {link.label}
          </Link>
        ))}
        <a href={LOGIN_URL} className={NAV_LINK}>
          {LOGIN_LABEL}
        </a>
        <HeaderCta />
      </nav>
      <MobileMenu />
    </header>
  );
}
