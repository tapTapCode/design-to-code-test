const steps = [
  { num: "01", label: "Consult" },
  { num: "02", label: "Match" },
  { num: "03", label: "Advocate" },
];

export default function Process() {
  return (
    <section className="bg-cream py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-cormorant text-5xl md:text-6xl font-light text-dark mb-16">
          <em>Close Attention To What You Need</em>
        </h2>

        <div className="flex items-center justify-center gap-4 md:gap-8 mb-14">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-4 md:gap-8">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-dark flex items-center justify-center border-2 border-gold/40 mb-4">
                  <span className="font-cormorant text-gold text-2xl italic">{step.num}</span>
                </div>
                <p className="font-jost text-dark tracking-[0.25em] text-xs uppercase font-medium">{step.label}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden sm:flex items-center text-dark/30 mb-4">
                  <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
                    <path
                      d="M0 8h34M28 2l8 6-8 6"
                      stroke="#c9a07a"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-5 font-jost text-dark/65 text-sm leading-relaxed mb-10 max-w-3xl mx-auto">
          <p>
            When you have your first consultation with our firm, you will personally speak with Deer Designer or another
            senior level attorney to tell your story. From there, you will work with one lawyer for the duration of your
            case. You will not get passed to a junior associate or be lost in the shuffle.
          </p>
          <p>
            We take care to match you with the attorney at our firm who can be of the most help in your unique situation. We
            respect that this is your life, and what happens now can have cascading effects in the future. We aim to ensure
            that you can face the future from a position of strength and hope.
          </p>
        </div>

        <a href="#" className="btn-gold inline-flex items-center gap-2">
          Learn More About Us
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
