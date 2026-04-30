import Image from "next/image";

export default function BoardCertified() {
  return (
    <section className="bg-cream px-section-x py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="flex justify-center">
          <div className="relative h-56 w-56 shrink-0 sm:h-64 sm:w-64 md:h-72 md:w-72">
            <Image
              src="/images/board-certified-logo.png"
              alt="Board Certified — North Carolina family law specialization"
              width={410}
              height={410}
              className="h-full w-full object-contain"
              sizes="(min-width: 768px) 288px, (min-width: 640px) 256px, 224px"
              decoding="async"
            />
          </div>
        </div>

        <div className="min-w-0">
          <h2 className="mb-6 font-cormorant text-3xl font-light leading-tight text-dark sm:text-4xl md:text-5xl">
            <span className="block italic">Caring Representation Led By</span>
            <span className="mt-1 block text-gold">Board-Certified Specialists</span>
          </h2>
          <div className="mb-8 space-y-4 font-cormorant text-[17px] leading-relaxed text-dark/80 sm:text-[18.77px] sm:leading-[27.46px]">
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
          <a
            href="#"
            className="btn-gold inline-flex w-full min-h-[48px] max-w-full items-center gap-2 text-xs sm:text-sm"
          >
            <span className="min-w-0 flex-1 text-left leading-snug whitespace-nowrap truncate">
              What Does It Mean to Be a Certified Family Law Specialist?
            </span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="shrink-0"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
