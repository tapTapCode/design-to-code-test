"use client";

import { useState } from "react";
import DeerLogo from "./DeerLogo";

const navLinks = [
  "About",
  "Family Law",
  "Estate Planning",
  "Testimonials",
  "Resources",
  "Contact",
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-dark/90 backdrop-blur-sm border-b border-white/5 px-6 py-2 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="w-7 h-7 rounded-full border border-gold/50 flex items-center justify-center hover:border-gold transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a07a" strokeWidth="2">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a
            href="#"
            className="w-7 h-7 rounded-full border border-gold/50 flex items-center justify-center hover:border-gold transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a07a" strokeWidth="2">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="#"
            className="w-7 h-7 rounded-full border border-gold/50 flex items-center justify-center hover:border-gold transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a07a" strokeWidth="2">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
              <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#c9a07a" stroke="none" />
            </svg>
          </a>
        </div>
        <a
          href="tel:9196269148"
          className="font-jost text-white/80 tracking-widest text-xs uppercase hover:text-gold transition-colors"
        >
          Call 919-626-9148
        </a>
      </div>

      <nav className="bg-dark/95 backdrop-blur-md px-8 py-4 flex items-center justify-between border-b border-white/5">
        <DeerLogo />

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="font-jost text-white/80 tracking-[0.15em] text-xs uppercase hover:text-gold transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden lg:block border border-gold/70 text-gold font-jost tracking-[0.2em] text-xs uppercase px-6 py-3 hover:bg-gold hover:text-dark transition-all duration-300"
        >
          Schedule a Consultation
        </a>

        <button
          type="button"
          className="lg:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <>
                <path d="M3 12h18M3 6h18M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-dark/98 backdrop-blur-md border-b border-white/10 px-8 py-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="font-jost text-white/80 tracking-[0.15em] text-xs uppercase hover:text-gold transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="border border-gold/70 text-gold font-jost tracking-[0.2em] text-xs uppercase px-6 py-3 text-center hover:bg-gold hover:text-dark transition-all duration-300"
            onClick={() => setMobileOpen(false)}
          >
            Schedule a Consultation
          </a>
        </div>
      )}
    </header>
  );
}
