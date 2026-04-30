import DeerLogo from "./DeerLogo";

const quickLinks = ["About Us", "Blog", "Testimonials", "Resources", "Contact", "Schedule a Consultation"];
const familyLaw = [
  "Divorce",
  "High-Asset Divorce",
  "Child Custody",
  "Child Support",
  "Property Division",
  "Spousal Support",
  "Prenuptial Agreements",
  "Domestic Violence",
];
const estatePlanning = ["Will and Trust", "Power of Attorney"];

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6">
            <DeerLogo />
            <div className="flex gap-3">
              {[
                <path key="fb" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
                <>
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </>,
                <>
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#c9a07a" stroke="none" />
                </>,
              ].map((icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center hover:border-gold transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a07a" strokeWidth="1.5">
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-jost text-gold tracking-[0.25em] text-xs uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="font-jost text-white/40 text-xs tracking-[0.15em] uppercase hover:text-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-jost text-gold tracking-[0.25em] text-xs uppercase mb-6">Family Law</h4>
            <ul className="space-y-3">
              {familyLaw.map((link) => (
                <li key={link}>
                  <a href="#" className="font-jost text-white/40 text-xs tracking-[0.15em] uppercase hover:text-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-jost text-gold tracking-[0.25em] text-xs uppercase mb-6">Estate Planning</h4>
            <ul className="space-y-3">
              {estatePlanning.map((link) => (
                <li key={link}>
                  <a href="#" className="font-jost text-white/40 text-xs tracking-[0.15em] uppercase hover:text-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex gap-6">
            <a href="#" className="font-jost text-white/30 text-xs tracking-[0.15em] uppercase hover:text-gold transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-jost text-white/30 text-xs tracking-[0.15em] uppercase hover:text-gold transition-colors">
              Disclaimer
            </a>
          </div>
          <p className="font-jost text-white/30 text-xs tracking-[0.1em] uppercase">© Deer Designer Family Law, P.L.L.C.</p>
          <p className="font-jost text-white/20 text-xs tracking-[0.1em] uppercase">Designed by Second Click Media</p>
        </div>
      </div>
    </footer>
  );
}
