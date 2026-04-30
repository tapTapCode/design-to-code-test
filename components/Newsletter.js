"use client";

import { useState } from "react";
import { NEWSLETTER_BENEFITS } from "@/data/newsletter";

export default function Newsletter() {
  const [form, setForm] = useState({ name: "", email: "" });

  return (
    <section className="bg-cream px-section-x py-14 sm:py-[90px]">
      <div className="mx-auto grid max-w-[1240px] items-end gap-10 md:grid-cols-2 md:gap-16">
        <div className="flex max-w-[573px] flex-col gap-5 sm:gap-6">
          <div>
            <p className="section-label-cocoa">Newsletter Signup</p>
            <h2 className="mt-1 font-cormorant text-[clamp(1.75rem,4vw,2.8rem)] font-light italic leading-tight text-dark sm:leading-[1.2] md:leading-[56px]">
              <em>
                Ex Files featuring <span className="text-gold-muted">Pour</span>{" "}
                <span className="text-gold-muted">Decisions</span>
              </em>
            </h2>
          </div>
          <ul className="flex flex-col gap-3 sm:gap-4">
            {NEWSLETTER_BENEFITS.map((item, i) => (
              <li key={i} className="flex items-start gap-3 font-cormorant text-[17px] leading-relaxed text-dark sm:text-[18.77px] sm:leading-[27.46px]">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
          <p className="font-cormorant text-[17px] italic leading-relaxed text-dark sm:text-[18.77px] sm:leading-[27.46px]">
            And for a fun twist: don&apos;t miss our &quot;Pour Decisions&quot; section, featuring wine tips from our lawyer-wine
            specialist Deer Designer!
          </p>
        </div>

        <div className="flex w-full max-w-[475px] flex-col gap-6 justify-self-stretch sm:gap-8 md:justify-self-end">
          <input
            type="text"
            placeholder="Enter your Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="min-h-[48px] w-full rounded border-2 border-border-soft bg-white px-4 py-3 font-cormorant text-[17px] text-dark placeholder:text-dark/40 focus:border-gold focus:outline-none sm:text-[18.77px]"
          />
          <input
            type="email"
            placeholder="Enter your Email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="min-h-[48px] w-full rounded border-2 border-border-soft bg-white px-4 py-3 font-cormorant text-[17px] text-dark placeholder:text-dark/40 focus:border-gold focus:outline-none sm:text-[18.77px]"
          />
          <button type="button" className="btn-gold min-h-[48px] w-full">
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
}
