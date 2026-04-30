"use client";

import { useState } from "react";

export default function Newsletter() {
  const [form, setForm] = useState({ name: "", email: "" });

  return (
    <section className="bg-cream py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="section-label">Newsletter Signup</p>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light text-dark leading-tight mb-8">
            <em>Ex Files featuring</em> <span className="text-gold">Pour Decisions</span>
          </h2>
          <ul className="space-y-3 mb-6">
            {[
              "Stay up to date on changes in North Carolina law",
              "Get specialist legal insights to your most pressing family law questions",
              "Access exclusive guides and resources you won't find anywhere else",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 font-jost text-dark/70 text-sm leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <p className="font-cormorant italic text-dark/60 text-sm leading-relaxed">
            And for a fun twist: don&apos;t miss our &quot;Pour Decisions&quot; section, featuring wine tips from our
            lawyer-wine specialist Deer Designer!
          </p>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border border-dark/20 bg-white/60 px-5 py-4 font-jost text-sm text-dark placeholder-dark/40 focus:outline-none focus:border-gold transition-colors"
          />
          <input
            type="email"
            placeholder="Enter your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border border-dark/20 bg-white/60 px-5 py-4 font-jost text-sm text-dark placeholder-dark/40 focus:outline-none focus:border-gold transition-colors"
          />
          <button type="button" className="w-full btn-gold py-4 mt-2">
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
}
