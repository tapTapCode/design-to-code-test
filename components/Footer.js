import Image from "next/image";
import { FOOTER_ESTATE_PLANNING, FOOTER_FAMILY_LAW, FOOTER_QUICK_LINKS } from "@/data/footer";

const socialPaths = [
  <path key="fb" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  <>
    <path key="li1" d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect key="li2" x="2" y="9" width="4" height="12" />
    <circle key="li3" cx="4" cy="4" r="2" />
  </>,
  <>
    <path
      key="yt1"
      d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"
    />
    <polygon key="yt2" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#C49E78" stroke="none" />
  </>,
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark">
      <div className="mx-auto max-w-6xl px-section-x py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4 lg:gap-12">
          <div className="flex flex-col items-center gap-6 sm:col-span-2 sm:items-start lg:col-span-1">
            <a href="/" className="inline-flex shrink-0" aria-label="Deer Designer — home">
              <Image
                src="/images/footer-logo.png"
                alt="Deer Designer"
                width={129}
                height={129}
                className="h-[100px] w-[100px] object-contain sm:h-[129px] sm:w-[129px]"
              />
            </a>
            <div className="flex gap-3">
              {socialPaths.map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 transition-colors hover:border-gold"
                  aria-label={["Facebook", "LinkedIn", "YouTube"][i]}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C49E78" strokeWidth="1.5" aria-hidden>
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="text-center sm:text-left">
            <h4 className="mb-4 font-aboreto text-xs uppercase tracking-[0.25em] text-gold sm:mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-aboreto text-xs uppercase tracking-[0.15em] text-white/40 transition-colors hover:text-gold"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center sm:text-left">
            <h4 className="mb-4 font-aboreto text-xs uppercase tracking-[0.25em] text-gold sm:mb-6">Family Law</h4>
            <ul className="space-y-3">
              {FOOTER_FAMILY_LAW.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-aboreto text-xs uppercase tracking-[0.15em] text-white/40 transition-colors hover:text-gold"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center sm:text-left sm:col-span-2 lg:col-span-1">
            <h4 className="mb-4 font-aboreto text-xs uppercase tracking-[0.25em] text-gold sm:mb-6">Estate Planning</h4>
            <ul className="space-y-3">
              {FOOTER_ESTATE_PLANNING.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-aboreto text-xs uppercase tracking-[0.15em] text-white/40 transition-colors hover:text-gold"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 px-section-x py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:flex-wrap sm:gap-3 sm:text-left">
          <div className="flex flex-wrap justify-center gap-4 sm:justify-start sm:gap-6">
            <a
              href="#"
              className="font-aboreto text-xs uppercase tracking-[0.15em] text-white/30 transition-colors hover:text-gold"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="font-aboreto text-xs uppercase tracking-[0.15em] text-white/30 transition-colors hover:text-gold"
            >
              Disclaimer
            </a>
          </div>
          <p className="font-aboreto text-xs uppercase tracking-[0.1em] text-white/30">© Deer Designer Family Law, P.L.L.C.</p>
          <p className="font-aboreto text-xs uppercase tracking-[0.1em] text-white/20">Designed by Second Click Media</p>
        </div>
      </div>
    </footer>
  );
}
