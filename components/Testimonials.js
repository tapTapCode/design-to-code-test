"use client";

import Image from "next/image";
import { useState } from "react";
import { TESTIMONIAL_CATEGORIES, TESTIMONIALS_BY_CATEGORY } from "@/data/testimonials";
import { sliceTestimonialsPage, testimonialTotalPages } from "@/lib/testimonialPagination";

export default function Testimonials() {
  const [{ activeCategory, page }, setNav] = useState({ activeCategory: "Family", page: 0 });
  const current = TESTIMONIALS_BY_CATEGORY[activeCategory] || [];
  const totalPages = testimonialTotalPages(current.length, 2);
  const activePage = Math.min(page, totalPages - 1);
  const panelId = `testimonial-panel-${activeCategory}`;

  const handleCategory = (cat) => setNav({ activeCategory: cat, page: 0 });

  const visible = sliceTestimonialsPage(current, activePage, 2);

  return (
    <section className="bg-dark px-section-x pb-14 pt-14 sm:pb-[91px] sm:pt-[90px]">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-10 sm:gap-16">
        <div className="flex w-full flex-col items-center gap-8 sm:gap-9">
          <div className="flex w-full max-w-[1202px] flex-col items-center gap-8 sm:gap-[50px]">
            <div className="flex flex-col items-center gap-1 text-center">
              <p className="section-label !mb-0 text-center">Testimonials</p>
              <h2 className="px-1 font-cormorant text-[clamp(1.85rem,4.5vw,3.5rem)] font-medium italic leading-tight text-cream sm:px-0 sm:leading-[56.32px]">
                Hear What Our Clients Have to Say
              </h2>
            </div>

            <div className="flex w-full max-w-full flex-wrap items-center justify-center gap-2 sm:gap-[15px]">
              {TESTIMONIAL_CATEGORIES.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleCategory(id)}
                  className={`min-h-9 rounded-[23px] border-[1.5px] border-gold px-4 py-1.5 font-aboreto text-sm font-normal leading-snug transition-all duration-300 sm:min-h-8 sm:px-6 sm:py-1 sm:text-lg sm:leading-[26.28px] ${
                    activeCategory === id ? "bg-gold text-ivory" : "bg-transparent text-gold hover:bg-gold/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={`testimonial-tab-${activeCategory}-${activePage}`}
            className="flex w-full flex-col flex-wrap items-stretch justify-center gap-8 sm:gap-[50px] md:flex-row md:items-start"
          >
            {visible.map((t, i) => (
              <div
                key={`${activeCategory}-${activePage}-${t.name}-${i}`}
                className="bezel-gold-soft flex min-h-0 w-full max-w-[595px] flex-col items-center gap-5 rounded-[13px] border border-gold-soft bg-[rgba(255,247,240,0.03)] px-6 pb-6 pt-7 sm:min-h-[380px] sm:gap-[25px] sm:px-[41px] sm:pb-[29px] sm:pt-[35px] md:min-h-[436px] md:flex-1 md:min-w-0"
              >
                <div className="flex justify-center opacity-50">
                  <Image
                    src="/images/icon-testimonial-quotes.png"
                    alt=""
                    width={51}
                    height={51}
                    className="h-9 w-[45px] object-contain"
                    aria-hidden
                  />
                </div>
                <p className="max-w-[512px] text-center font-cormorant text-[clamp(1.05rem,3.2vw,1.625rem)] font-normal italic leading-snug text-cream sm:text-[22px] md:text-[26px]">
                  {t.text}
                </p>
                <div className="mt-auto flex w-full items-center gap-[15px] sm:max-w-[170px]">
                  <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-2 border-gold bg-white/10 sm:h-[60px] sm:w-[60px]">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,247,240,0.5)" strokeWidth="1.5" aria-hidden>
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8" />
                    </svg>
                  </div>
                  <div className="min-w-0 text-left">
                    <p className="font-aboreto text-[15px] font-normal leading-snug text-gold sm:text-[17px] sm:leading-[26.28px]">{t.name}</p>
                    <p className="font-cormorant text-[15px] italic leading-snug text-cream/60 sm:text-[17px] sm:leading-[26.28px]">{t.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full justify-center gap-[7.5px] py-1" role="tablist" aria-label="Testimonial pages">
          {Array.from({ length: totalPages }).map((_, i) => {
            const isActive = i === activePage;
            return (
              <button
                key={i}
                id={`testimonial-tab-${activeCategory}-${i}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={panelId}
                aria-current={isActive ? "true" : undefined}
                aria-label={`Testimonials page ${i + 1} of ${totalPages}`}
                onClick={() => setNav((n) => ({ ...n, page: i }))}
                className="group inline-flex h-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-[11px] w-8 bg-gold"
                      : "h-3 w-3 bg-[rgba(255,247,240,0.2)] group-hover:bg-[rgba(255,247,240,0.35)] group-focus-visible:bg-[rgba(255,247,240,0.35)]"
                  }`}
                  aria-hidden
                />
              </button>
            );
          })}
        </div>

        <a href="#" className="btn-gold inline-flex min-h-[48px] items-center gap-3">
          Read More Testimonials
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
