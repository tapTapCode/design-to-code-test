export default function BoardCertified() {
  return (
    <section className="bg-cream py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="flex justify-center">
          <div className="relative w-72 h-72 flex items-center justify-center">
            <svg viewBox="0 0 300 300" className="absolute inset-0 w-full h-full">
              {Array.from({ length: 36 }).map((_, i) => {
                const angle = (i * 360) / 36;
                const rad = (angle * Math.PI) / 180;
                const x = 150 + 130 * Math.cos(rad);
                const y = 150 + 130 * Math.sin(rad);
                return <circle key={i} cx={x} cy={y} r="8" fill="#c9a07a" opacity="0.9" />;
              })}
              <circle cx="150" cy="150" r="118" fill="#c9a07a" opacity="0.15" />
              <circle cx="150" cy="150" r="108" fill="#c9a07a" opacity="0.2" />
              <circle cx="150" cy="150" r="96" fill="#c9a07a" />
              <circle cx="150" cy="150" r="88" fill="#b8956a" />
              <circle cx="150" cy="150" r="80" fill="#c9a07a" opacity="0.3" />
            </svg>
            <div className="relative z-10 text-center">
              <p className="font-jost text-dark font-bold tracking-[0.25em] text-xs uppercase">Board</p>
              <p className="font-jost text-dark font-bold tracking-[0.25em] text-xs uppercase">Certified</p>
              <div className="mt-2 flex justify-center">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path d="M4 20L16 32L36 10" stroke="#191c27" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex gap-1 mt-2 justify-center">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="10" height="10" viewBox="0 0 24 24" fill="#191c27">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-dark leading-tight mb-6">
            <em>Caring Representation Led By</em>
            <br />
            <span className="text-gold">Board-Certified Specialists</span>
          </h2>
          <div className="space-y-4 font-jost text-dark/70 text-sm leading-relaxed mb-8">
            <p>
              When you are facing a divorce or another family law challenge in the Triangle area, it can seem like the
              world is falling apart around you. At Deer Designer Family Law, P.L.L.C., we understand the turmoil you are
              going through, and we are committed to guiding you toward the best resolution possible.
            </p>
            <p>
              Our team of attorneys is led by Gray Deer Designer and Autumn Osbourne, both specialists with a board
              certification in family law from the North Carolina State Board of Legal Specialization, and includes other
              board-certified family law specialists as well. You can count on our depth of experience and dedication to
              excellence to help you through this difficult time.
            </p>
          </div>
          <a href="#" className="btn-gold inline-flex items-center gap-2 text-xs">
            What Does It Mean to Be a Certified Family Law Specialist?
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
