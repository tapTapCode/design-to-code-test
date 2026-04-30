"use client";

import { useState } from "react";

const categories = ["Family", "Divorce", "Child Custody", "Domestic Violence"];

const testimonials = {
  Family: [
    {
      text: "Autumn Osbourne offered top-notch counsel and legal support during a difficult, high-conflict divorce. My family wouldn't be where we are today without her. The entire Deer Designer Family Law team — from Autumn to paralegals to office staff — consistently goes above and beyond for their clients. I can't recommend Autumn and Deer Designer Family Law enough. Thank you!",
      name: "Mary",
      subtitle: "Family Law Client",
    },
    {
      text: "We highly recommend the legal services of attorney Buckley. Attorney Buckley has represented us in a very difficult family issue and we have been more than satisfied. The firm is extremely knowledgeable about family law and has consistently conducted themselves with the utmost professionalism. We would not think of going into a courtroom without them.",
      name: "David and Pam",
      subtitle: "Family Law Clients",
    },
  ],
  Divorce: [
    {
      text: "From the very first consultation, I knew I was in good hands. The team was compassionate, knowledgeable, and always kept me informed throughout the entire process. They fought hard for a fair outcome and I couldn't be more grateful.",
      name: "Jennifer T.",
      subtitle: "Divorce Client",
    },
    {
      text: "Going through a divorce is incredibly stressful, but this firm made the process as smooth as possible. Their expertise in high-asset divorces was invaluable, and they protected my financial interests at every turn.",
      name: "Robert M.",
      subtitle: "Divorce Client",
    },
  ],
  "Child Custody": [
    {
      text: "When it came to my children's future, I needed the best. Deer Designer Family Law delivered. They crafted a custody agreement that truly put my children first and helped us reach a solution that works for everyone.",
      name: "Sarah K.",
      subtitle: "Child Custody Client",
    },
    {
      text: "The attorneys here understood how important this case was to me. They were thorough, prepared, and genuinely cared about the outcome for my kids. I would recommend them to any parent facing a custody battle.",
      name: "Michael R.",
      subtitle: "Child Custody Client",
    },
  ],
  "Domestic Violence": [
    {
      text: "In the most vulnerable time of my life, this firm provided not just legal support but genuine compassion. They moved quickly to protect me and my children, and I felt safe and supported throughout the entire process.",
      name: "Anonymous",
      subtitle: "Domestic Violence Client",
    },
    {
      text: "I cannot thank the team enough for their swift action and unwavering support. They understood the urgency of my situation and made sure I was protected at every step. Truly exceptional advocates.",
      name: "Christine L.",
      subtitle: "Domestic Violence Client",
    },
  ],
};

export default function Testimonials() {
  const [activeCategory, setActiveCategory] = useState("Family");
  const [page, setPage] = useState(0);
  const current = testimonials[activeCategory] || [];
  const totalPages = Math.ceil(current.length / 2);

  const handleCategory = (cat) => {
    setActiveCategory(cat);
    setPage(0);
  };

  return (
    <section className="bg-dark py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label">Testimonials</p>
          <h2 className="font-cormorant text-5xl md:text-6xl font-light text-white mb-10">
            <em>Hear What Our Clients Have to Say</em>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategory(cat)}
                className={`font-jost tracking-[0.2em] text-xs uppercase px-6 py-2.5 rounded-full border transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gold border-gold text-dark"
                    : "border-white/30 text-white/70 hover:border-gold/50 hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {current.slice(page * 2, page * 2 + 2).map((t, i) => (
            <div key={i} className="border border-white/10 bg-white/5 p-10 rounded-sm">
              <div className="text-gold/50 mb-6">
                <svg width="40" height="32" viewBox="0 0 40 32" fill="currentColor">
                  <path d="M0 32V20C0 12.8 2.8 7.2 8.4 3.2L11.6 6.4C8.8 8.4 7.2 11.6 6.8 16H12V32H0zm22 0V20c0-7.2 2.8-12.8 8.4-16.8L33.6 6.4c-2.8 2-4.4 5.2-4.8 9.6H34V32H22z" />
                </svg>
              </div>
              <p className="font-cormorant italic text-white/80 text-lg leading-relaxed mb-8">{t.text}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8" />
                  </svg>
                </div>
                <div>
                  <p className="font-jost text-gold tracking-[0.15em] text-xs uppercase">{t.name}</p>
                  <p className="font-cormorant italic text-white/40 text-sm">{t.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mb-10">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === page ? "w-8 h-2 bg-gold" : "w-2 h-2 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Page ${i + 1}`}
              />
            ))}
          </div>
        )}

        <div className="text-center">
          <a href="#" className="btn-gold inline-flex items-center gap-2">
            Read More Testimonials
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
