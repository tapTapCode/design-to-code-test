export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1511895426328-dc8714191011?w=1600&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-dark/60" />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg className="absolute w-full h-full opacity-20" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path d="M -100 450 Q 200 100 500 450 Q 200 800 -100 450" stroke="#c9a07a" strokeWidth="1" fill="none" />
          <path d="M 1540 450 Q 1240 100 940 450 Q 1240 800 1540 450" stroke="#c9a07a" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center pt-32 pb-16">
        <div className="bg-dark/40 backdrop-blur-sm border border-white/10 rounded-sm px-12 py-16">
          <h1 className="font-cormorant text-6xl md:text-7xl lg:text-8xl font-light text-white leading-tight mb-6">
            <em>Your Future</em> <span className="text-gold">Starts Here</span>
          </h1>
          <p className="font-jost text-white/80 text-sm md:text-base tracking-wide leading-relaxed mb-8 max-w-xl mx-auto">
            Divorce &amp; Family Law Attorneys Serving Durham, Raleigh, Cary, the Triangle, and Throughout North Carolina.
          </p>

          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="h-px w-8 bg-gold/60" />
            <p className="font-jost text-gold tracking-[0.3em] text-xs uppercase">
              ★ Led by Board Certified Specialists in Family Law ★
            </p>
            <div className="h-px w-8 bg-gold/60" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:9196269148" className="btn-gold inline-flex items-center justify-center gap-2">
              Call Now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className="btn-outline inline-flex items-center justify-center gap-2">
              Schedule a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
