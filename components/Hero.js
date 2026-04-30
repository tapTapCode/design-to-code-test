export default function Hero() {
  return (
    <section className="relative flex min-h-[520px] items-center justify-center overflow-hidden sm:min-h-[600px] md:min-h-screen">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/hero-banner.jpg')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(22,25,31,0.8)] via-[rgba(22,25,31,0.4)] to-[rgba(22,25,31,1)]" />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <svg className="absolute h-full w-full opacity-20" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <path d="M -100 450 Q 200 100 500 450 Q 200 800 -100 450" stroke="#C49E78" strokeWidth="1" fill="none" />
          <path d="M 1540 450 Q 1240 100 940 450 Q 1240 800 1540 450" stroke="#C49E78" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[870px] px-section-x pb-12 pt-[calc(7rem+env(safe-area-inset-top,0px))] text-center sm:pb-16 sm:pt-[calc(8rem+env(safe-area-inset-top,0px))]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-8 shadow-hero backdrop-blur-sm sm:px-8 sm:py-10 md:px-[47px] md:py-[49px]">
          <div className="mx-auto flex max-w-[776px] flex-col items-center gap-5 sm:gap-[27px]">
            <h1 className="font-cormorant text-[clamp(2rem,5.5vw,4.5rem)] font-light italic leading-[1.12] text-cream sm:text-[clamp(2.5rem,6vw,4.5rem)]">
              <em>
                Your Future <span className="text-gold">Starts Here</span>
              </em>
            </h1>
            <p className="max-w-[630px] font-cormorant text-lg font-normal leading-relaxed text-cream-ink sm:text-xl sm:leading-[29.25px]">
              Divorce &amp; Family Law Attorneys Serving Durham, Raleigh, Cary, the Triangle, and Throughout North Carolina.
            </p>

            <p className="max-w-[630px] px-1 font-aboreto text-[13px] font-normal uppercase leading-snug tracking-[0.12em] text-gold sm:px-0 sm:text-[15px] sm:leading-[18.77px] sm:tracking-[0.175em]">
              ★ Led By Board Certified Specialists In Family Law ★
            </p>

            <div className="flex w-full max-w-md flex-col justify-center gap-4 sm:max-w-none sm:flex-row sm:gap-6">
              <a href="tel:9196269148" className="btn-gold inline-flex min-h-[48px] min-w-[199px] items-center justify-center gap-3">
                Call Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a href="#contact" className="btn-outline inline-flex min-h-[48px] items-center justify-center gap-3">
                Schedule a Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
