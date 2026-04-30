const iconClass = "text-gold";

const services = [
  {
    title: "Divorce & Separation",
    desc: "Steady, strategic guidance through divorce, with a focus on protecting your future at every stage.",
    icon: (
      <span className={iconClass}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <circle cx="14" cy="12" r="5" />
          <circle cx="26" cy="12" r="5" />
          <path d="M4 34c0-5.5 4.5-10 10-10M36 34c0-5.5-4.5-10-10-10" />
          <path d="M18 22l2 4 2-4" strokeLinejoin="round" />
        </svg>
      </span>
    ),
  },
  {
    title: "High-Asset Divorce",
    desc: "Sophisticated representation for divorces involving substantial assets, complex finances, and long-term financial interests.",
    icon: (
      <span className={iconClass}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <rect x="6" y="16" width="12" height="18" />
          <rect x="22" y="10" width="12" height="24" />
          <path d="M10 16V10M26 10V6M14 16V12" />
          <path d="M6 34h28" />
        </svg>
      </span>
    ),
  },
  {
    title: "Child Custody",
    desc: "Thoughtful advocacy for parenting arrangements that protect your children and preserve what matters most.",
    icon: (
      <span className={iconClass}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <circle cx="20" cy="10" r="4" />
          <path d="M12 36c0-4.4 3.6-8 8-8s8 3.6 8 8" />
          <path d="M20 18v10M14 26l6-4 6 4" />
          <circle cx="8" cy="16" r="3" />
          <circle cx="32" cy="16" r="3" />
          <path d="M2 34c0-3.3 2.7-6 6-6M38 34c0-3.3-2.7-6-6-6" />
        </svg>
      </span>
    ),
  },
  {
    title: "Child Support",
    desc: "Clear, informed guidance on establishing, modifying, and enforcing child support with care and precision.",
    icon: (
      <span className={iconClass}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <circle cx="20" cy="12" r="6" />
          <path d="M20 6V2M20 22v-4M17 9h6M8 32h24c0-6.6-5.4-12-12-12S8 25.4 8 32z" />
          <path d="M16 26l4 4 4-4" />
        </svg>
      </span>
    ),
  },
  {
    title: "Property Division",
    desc: "Strategic counsel for dividing assets and debts in a way that safeguards your financial future.",
    icon: (
      <span className={iconClass}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <path d="M20 4L4 16v20h32V16L20 4z" />
          <rect x="14" y="22" width="12" height="14" />
          <path d="M14 22v14M26 22v14M20 4v12" />
        </svg>
      </span>
    ),
  },
  {
    title: "Spousal Support",
    desc: "Experienced representation in alimony matters involving lifestyle, earning capacity, and long-term stability.",
    icon: (
      <span className={iconClass}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <path d="M20 34l-12-12a8 8 0 0 1 12-10.6A8 8 0 0 1 32 22L20 34z" />
          <line x1="20" y1="34" x2="20" y2="38" />
          <path d="M14 38h12" />
        </svg>
      </span>
    ),
  },
  {
    title: "Prenuptial Agreements",
    desc: "Carefully crafted agreements designed to protect assets, set clear expectations, and support peace of mind.",
    icon: (
      <span className={iconClass}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <rect x="8" y="6" width="24" height="30" rx="1" />
          <path d="M14 14h12M14 20h12M14 26h8" />
          <path d="M24 30l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    ),
  },
  {
    title: "Estate Planning",
    desc: "Personalized estate planning services to help you protect your wishes, your assets, and the people you love.",
    icon: (
      <span className={iconClass}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <rect x="6" y="8" width="28" height="26" rx="1" />
          <path d="M6 16h28M14 8v8M26 8v8" />
          <path d="M12 24h16M12 28h10" />
        </svg>
      </span>
    ),
  },
  {
    title: "Domestic Violence",
    desc: "Compassionate, decisive legal support when your safety, stability, and next steps cannot wait.",
    icon: (
      <span className={iconClass}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <path d="M20 8c6 0 12 4 12 10 0 8-12 18-12 18S8 26 8 18c0-6 6-10 12-10z" />
          <path d="M14 22l4-8 4 6 3-3 2 2" strokeLinejoin="round" />
        </svg>
      </span>
    ),
  },
];

export default function Services() {
  return (
    <section className="bg-dark px-section-x pb-16 pt-14 sm:pb-[100px] sm:pt-[90px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 sm:gap-16">
        <div className="flex flex-col items-center gap-0.5 text-center">
          <p className="section-label">Deer Designer Family Practice Areas</p>
          <h2 className="max-w-[805px] font-cormorant text-[clamp(1.85rem,4.5vw,3.5rem)] font-medium italic leading-tight text-cream sm:leading-snug md:leading-[56px]">
            Legal Guidance For Every Step Forward
          </h2>
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="service-card group min-h-0 sm:min-h-[293px]">
              <div className="mb-4">{service.icon}</div>
              <h3 className="mb-3 font-aboreto text-[17px] font-normal leading-snug text-cream sm:mb-4 sm:text-[18.77px] sm:leading-[26.28px]">
                {service.title}
              </h3>
              <p className="mb-6 flex-1 font-cormorant text-[17px] leading-relaxed text-cream-muted sm:mb-8 sm:text-[18.77px] sm:leading-[27.46px]">
                {service.desc}
              </p>
              <a
                href="#"
                className="mt-auto inline-flex min-h-[44px] items-center gap-2 font-aboreto text-sm uppercase tracking-[0.0875em] text-gold transition-all hover:gap-3 sm:text-base"
              >
                Learn More
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
