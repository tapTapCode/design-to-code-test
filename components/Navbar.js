"use client";

import { useState } from "react";
import DeerLogo from "@/components/DeerLogo";
import { NAV_LINKS } from "@/data/nav";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-gold-line bg-topbar px-section-x py-1.5">
        <div className="flex min-w-0 flex-shrink-0 items-center gap-2 text-gold sm:gap-3">
          <a
            href="#"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/50 transition-colors hover:border-gold"
            aria-label="Facebook"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a
            href="#"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/50 transition-colors hover:border-gold"
            aria-label="LinkedIn"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="#"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/50 transition-colors hover:border-gold"
            aria-label="YouTube"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
              <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
        <a
          href="tel:9196269148"
          className="min-w-0 shrink font-aboreto text-xs uppercase leading-tight tracking-[0.12em] text-cream-ink transition-colors hover:text-gold sm:text-base sm:leading-5 sm:tracking-[0.175em]"
        >
          <span className="hidden sm:inline">Call </span>
          <span className="whitespace-nowrap">919-626-9148</span>
        </a>
      </div>

      <nav className="flex min-h-[72px] items-center justify-between gap-3 border-b border-gold-line bg-dark px-section-x py-3 backdrop-blur-md sm:min-h-[91px] sm:py-[21px]">
        <DeerLogo className="min-w-0" />

        <div className="hidden items-center gap-[18px] lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="font-aboreto text-sm uppercase leading-[18.77px] tracking-[0.094em] text-ivory/80 transition-colors duration-200 hover:text-gold"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden h-auto min-h-[44px] w-[300px] items-center justify-center border border-gold bg-transparent px-4 py-[11px] font-aboreto text-[15px] uppercase leading-[18.77px] tracking-[0.0875em] text-gold transition-all duration-300 hover:bg-gold hover:text-dark lg:inline-flex"
        >
          Schedule a Consultation
        </a>

        <button
          type="button"
          className="-mr-1 shrink-0 rounded-md p-2 text-ivory transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-dark lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            {mobileOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </button>
      </nav>

      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="max-h-[min(100dvh,100vh)] overflow-y-auto overscroll-contain border-b border-white/10 bg-dark/98 px-6 py-6 backdrop-blur-md sm:px-8 lg:hidden"
        >
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="min-h-[44px] rounded-md py-2 font-aboreto text-sm uppercase tracking-[0.094em] text-ivory/80 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
                onClick={() => setMobileOpen(false)}
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              className="min-h-[44px] rounded-md border border-gold py-3 text-center font-aboreto text-[15px] uppercase tracking-[0.0875em] text-gold transition-all duration-300 hover:bg-gold hover:text-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
              onClick={() => setMobileOpen(false)}
            >
              Schedule a Consultation
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
