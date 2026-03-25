"use client";

import { useState } from "react";

export default function PartnerCTA() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="apply" className="bg-secondary-950 pt-32 pb-16 max-md:pt-16 max-md:pb-10">
      <div className="max-w-[1152px] mx-auto px-6">
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="font-serif text-[40px] font-bold leading-[1.15] -tracking-wide text-white max-md:text-[28px]">
            Want to sell lead generation without doing it yourself<span className="text-primary-500 font-serif">?</span>
          </h2>
          <p className="text-[17px] text-secondary-500 mt-4 mb-10">
            Takes 60 seconds. We get back to you within 24 hours.
          </p>

          {submitted ? (
            <div className="bg-success-200/20 border border-success-200/30 rounded-2xl p-10 text-center">
              <div className="w-14 h-14 rounded-full bg-success-200/30 flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-success-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3 className="text-[22px] font-bold text-white mb-2">Application received!</h3>
              <p className="text-secondary-500">We&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4 text-left"
            >
              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <div>
                  <label className="text-sm font-medium text-secondary-400 mb-1.5 block">Your name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-[10px] px-4 py-3 text-[15px] text-white placeholder:text-secondary-600 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-secondary-400 mb-1.5 block">Work email</label>
                  <input
                    type="email"
                    required
                    placeholder="john@agency.com"
                    className="w-full bg-white/5 border border-white/10 rounded-[10px] px-4 py-3 text-[15px] text-white placeholder:text-secondary-600 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <div>
                  <label className="text-sm font-medium text-secondary-400 mb-1.5 block">Company name</label>
                  <input
                    type="text"
                    required
                    placeholder="Acme Agency"
                    className="w-full bg-white/5 border border-white/10 rounded-[10px] px-4 py-3 text-[15px] text-white placeholder:text-secondary-600 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-secondary-400 mb-1.5 block">Website</label>
                  <input
                    type="url"
                    placeholder="https://agency.com"
                    className="w-full bg-white/5 border border-white/10 rounded-[10px] px-4 py-3 text-[15px] text-white placeholder:text-secondary-600 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-secondary-400 mb-1.5 block">What interests you?</label>
                <select
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-[10px] px-4 py-3 text-[15px] text-white focus:outline-none focus:border-primary-500 transition-colors appearance-none"
                  defaultValue=""
                >
                  <option value="" disabled className="text-secondary-600">Select an option</option>
                  <option value="dfy" className="text-secondary-950">Done-for-You service (I want to resell pipeline generation)</option>
                  <option value="software" className="text-secondary-950">Software commission (I want to refer clients to your tools)</option>
                  <option value="both" className="text-secondary-950">Both</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-primary-500 text-white font-sans text-[15px] font-semibold px-5 py-3.5 min-h-[52px] rounded-[10px] border-none cursor-pointer transition-all duration-200 shadow-[0_1px_2px_0_rgba(32,13,242,.18),0_0_8px_0_rgba(32,13,242,.12)] hover:bg-primary-600 hover:-translate-y-px mt-2"
              >
                Apply to become a partner &rarr;
              </button>
              <p className="text-center text-sm text-secondary-600 mt-3">
                Free to join &bull; Response within 24h
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
