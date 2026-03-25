export default function PartnerHero() {
  return (
    <>
      <section className="pt-40 pb-24 md:pb-16 text-center bg-secondary-950 text-white relative overflow-hidden">
        <div className="max-w-[1152px] mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-white/8 text-white/60 text-sm font-medium px-4 py-2 rounded-full mb-8 border border-white/10">
            <span className="w-2 h-2 bg-success-500 rounded-full inline-block animate-[pulse_2s_infinite]" />
            Partner Program
          </div>
          <h1 className="font-serif text-[clamp(38px,5.5vw,64px)] font-bold not-italic leading-none text-white max-w-[800px] mx-auto mb-6 tracking-tight max-md:text-[clamp(30px,8vw,38px)]">
            We find leads for your clients<span className="text-primary-500 font-serif">.</span>{" "}
            <em className="italic text-white">You send the invoice</em>
            <span className="text-primary-500 font-serif">.</span>
          </h1>
          <p className="text-[17px] text-secondary-500 max-w-[620px] mx-auto mb-10 leading-relaxed max-md:text-[15px]">
            We track which companies visit your client&apos;s website and contact them by email and LinkedIn. Under your brand. You set the price.
          </p>
          <div className="flex items-center justify-center gap-4 mb-0 flex-wrap">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 bg-primary-500 text-white font-sans text-[15px] font-medium px-5 py-3.5 min-h-[52px] rounded-[10px] border-none cursor-pointer no-underline transition-all duration-200 shadow-[0_1px_2px_0_rgba(32,13,242,.18),0_0_8px_0_rgba(32,13,242,.12)] hover:bg-primary-600 hover:-translate-y-px"
            >
              Apply to become a partner &rarr;
            </a>
          </div>
          <p className="text-sm text-white/40 mt-5">
            Two ways to earn: resell our services under your brand, or refer clients for 20% recurring.
          </p>
        </div>
      </section>

      {/* Wave divider */}
      <div className="bg-secondary-900 h-20 relative overflow-hidden max-md:h-12">
        <div className="absolute bottom-0 left-0 right-0 h-20 max-md:h-12 bg-white rounded-t-[50%_100%]" />
      </div>

      {/* Proof bar */}
      <div className="bg-white py-8 border-b border-secondary-300">
        <div className="max-w-[1152px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-[28px] font-bold text-secondary-950 -tracking-wide">47%</div>
              <div className="text-[13px] text-secondary-500 mt-1">LinkedIn acceptance rate</div>
            </div>
            <div>
              <div className="text-[28px] font-bold text-secondary-950 -tracking-wide">12%</div>
              <div className="text-[13px] text-secondary-500 mt-1">Reply rate (vs 2% industry avg)</div>
            </div>
            <div>
              <div className="text-[28px] font-bold text-secondary-950 -tracking-wide">450M</div>
              <div className="text-[13px] text-secondary-500 mt-1">Contact database</div>
            </div>
            <div>
              <div className="text-[28px] font-bold text-secondary-950 -tracking-wide">20-30%</div>
              <div className="text-[13px] text-secondary-500 mt-1">Website visitors identified</div>
            </div>
          </div>
          <p className="text-[12px] text-secondary-400 mt-3 text-center">Based on 12,000+ campaigns across 500+ companies</p>
        </div>
      </div>
    </>
  );
}
