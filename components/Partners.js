import Image from "next/image";
import { PARTNERS } from "@/data/partners";

export default function Partners() {
  return (
    <section className="bg-cream px-section-x py-14 sm:py-[91px]">
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto mb-12 flex max-w-[1202px] flex-col items-center gap-5 text-center sm:mb-16 sm:gap-6">
          <h2 className="font-cormorant text-[clamp(1.85rem,4.5vw,3.5rem)] font-medium italic leading-tight text-dark sm:leading-[56px]">
            Meet Our Partners
          </h2>
          <p className="max-w-[665px] px-1 font-cormorant text-[17px] leading-relaxed text-dark sm:px-0 sm:text-[18.77px] sm:leading-[27.46px]">
            Get to know the experienced leaders guiding our firm with strength, strategy, and a commitment to exceptional client
            service.
          </p>
        </div>

        <div className="mx-auto mb-10 flex max-w-[926px] flex-col flex-wrap justify-center gap-8 sm:mb-12 sm:gap-10 md:flex-row md:justify-between">
          {PARTNERS.map((p, i) => (
            <div
              key={p.name}
              className="group relative mx-auto w-full max-w-[279px] overflow-hidden rounded-[10.7px] shadow-card md:mx-0"
            >
              <div className="relative aspect-[279/371] w-full overflow-hidden">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 280px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority={i === 0}
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded-[10.7px]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 50%, rgba(22,25,31,1) 100%), rgba(0,0,0,0.2)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-1 px-5 pb-7 pt-6 sm:px-[23px] sm:pb-[35px] sm:pt-8">
                  <p className="font-aboreto text-[17px] font-normal leading-snug text-cream sm:text-[18.77px] sm:leading-[26.28px]">
                    {p.name}
                  </p>
                  <p className="font-cormorant text-[17px] italic leading-relaxed text-gold sm:text-[18.77px] sm:leading-[27.46px]">
                    {p.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a href="#" className="btn-gold inline-flex min-h-[48px] items-center gap-2">
            Meet All Attorneys
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
