import { OFFICES } from "@/data/offices";
import { formatOfficeAddressLines } from "@/lib/formatOfficeAddress";

export default function Offices() {
  return (
    <section id="contact" className="border-t border-gold-line bg-dark">
      <div className="mx-auto max-w-[1440px] px-section-x py-10 sm:py-[60px]">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-10 sm:gap-x-[27px]">
          {OFFICES.map((office) => (
            <div
              key={office.name}
              className="flex w-full max-w-[320px] flex-col items-center gap-[11px] text-center sm:max-w-[270px] sm:w-[270px]"
            >
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-gold/40">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C49E78" strokeWidth="1.5" aria-hidden>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3 className="font-aboreto text-xl font-normal leading-tight text-ivory sm:text-2xl sm:leading-[26.28px]">
                {office.name}
              </h3>
              <p
                title={formatOfficeAddressLines(office)}
                className="line-clamp-2 max-w-full whitespace-pre-line break-words px-2 text-center font-cormorant text-[17px] leading-[26px] text-ivory sm:px-0 sm:text-[18.77px] sm:leading-[27.46px]"
              >
                {formatOfficeAddressLines(office)}
              </p>
              <a
                href={office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-[140px] w-full max-w-[270px] items-center justify-center border border-gold-soft bg-white/5 transition-colors hover:border-gold/40 sm:h-[150px]"
              >
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  className="opacity-30 transition-opacity group-hover:opacity-50"
                  aria-hidden
                >
                  <rect x="4" y="8" width="40" height="32" rx="2" stroke="white" strokeWidth="1.5" />
                  <circle cx="18" cy="20" r="4" stroke="white" strokeWidth="1.5" />
                  <path d="M4 36l10-10 8 8 8-6 14 8" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
