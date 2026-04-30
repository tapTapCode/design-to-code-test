import { PROCESS_STEPS } from "@/data/process";

export default function Process() {
  return (
    <section className="bg-cream px-section-x py-14 sm:px-[clamp(24px,8vw,120px)] sm:py-[90px] md:px-[clamp(24px,15vw,217px)]">
      <div className="mx-auto flex max-w-[1007px] flex-col items-center gap-10 text-center sm:gap-16">
        <div className="w-full max-w-[573px] px-1 sm:px-0">
          <h2 className="font-cormorant text-[clamp(1.65rem,3.8vw,2.8rem)] font-normal italic leading-tight text-dark sm:leading-snug md:leading-[56.32px]">
            <em>Close Attention To What You Need</em>
          </h2>
        </div>

        <div className="flex w-full flex-col items-stretch gap-8 sm:gap-10">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 sm:gap-x-16 md:gap-x-20">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="flex w-[270px] max-w-full flex-col items-center gap-4 sm:gap-5">
                <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-gold bg-dark sm:h-20 sm:w-20">
                  <span className="font-cormorant text-[38px] font-medium leading-none text-gold sm:text-[45px] sm:leading-[56.32px]">
                    {step.num}
                  </span>
                </div>
                <p className="text-center font-aboreto text-xl font-normal leading-[26.28px] text-dark">{step.label}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto flex max-w-[967px] flex-col gap-3 sm:gap-4">
            <p className="text-center font-cormorant text-[17px] leading-relaxed text-dark sm:text-[18.77px] sm:leading-[27.46px]">
              When you have your first consultation with our firm, you will personally speak with Deer Designer or another
              senior level attorney to tell your story. From there, you will work with one lawyer for the duration of your
              case. You will not get passed to a junior associate or be lost in the shuffle.
            </p>
            <p className="text-center font-cormorant text-[17px] leading-relaxed text-dark sm:text-[18.77px] sm:leading-[27.46px]">
              We take care to match you with the attorney at our firm who can be of the most help in your unique situation.
              We respect that this is your life, and what happens now can have cascading effects in the future. We aim to
              ensure that you can face the future from a position of strength and hope.
            </p>
          </div>

          <div className="flex justify-center pt-2">
            <a href="#" className="btn-gold inline-flex min-h-[48px] items-center gap-3">
              Learn More About Us
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
