import { PaxvioLogo } from "@/components/PaxvioLogo";
import { COMPANY_LINKS, SIGNUP_URL, LOGIN_URL, LOGIN_LABEL } from "@/components/nav-links";
import { PRODUCTS, SERVICES } from "@/lib/products";
import { ExternalIcon, SmartLink } from "@/components/site/ui";

const LINK = "inline-flex items-center gap-1.5 hover:text-gold transition-colors";
const HEADING = "text-pearl text-xs font-semibold tracking-[0.15em] uppercase mb-4";

/**
 * Site footer: Products, Services, Company, Account. No Legal column yet: Terms and Privacy are not
 * written (site plan, 2026-11-27). Add it when those pages exist.
 */
export function SiteFooter() {
  return (
    <footer className="bg-deep-space text-[#A7AFBD]">
      <div className="mx-auto max-w-[1200px] px-6 pt-14 pb-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <PaxvioLogo height={26} title="Paxvio" />
            <p className="mt-4 text-[15px] leading-relaxed">Software and websites, starting with the DTF builder.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-16 gap-y-10 sm:flex sm:flex-wrap">
            <div>
              <h2 className={HEADING}>Products</h2>
              <ul className="space-y-3 text-[15px]">
                {PRODUCTS.map((p) => (
                  <li key={p.slug}>
                    <SmartLink href={p.href} className={LINK}>
                      {p.name}
                      {p.external ? <ExternalIcon /> : null}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={HEADING}>Services</h2>
              <ul className="space-y-3 text-[15px]">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <SmartLink href={s.href} className={LINK}>
                      {s.name}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={HEADING}>Company</h2>
              <ul className="space-y-3 text-[15px]">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <SmartLink href={link.href} className={LINK}>
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={HEADING}>Account</h2>
              <ul className="space-y-3 text-[15px]">
                <li><a href={LOGIN_URL} className={LINK}>{LOGIN_LABEL}</a></li>
                <li><a href={SIGNUP_URL} className={LINK}>Start free</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-sm">
          {/* Plain "Paxvio": Paxvio Inc. is not incorporated yet (roadmap/IMMEDIATE-ACTIONS.md). Add "Inc." once it is. */}
          <p>&copy; {new Date().getFullYear()} Paxvio. Built to trust.</p>
          <span className="text-gold/70 font-medium tracking-wider">Pax &middot; Vio</span>
        </div>
      </div>
    </footer>
  );
}
