export default function PartnerFounders() {
  return (
    <section className="bg-secondary-950 py-20 max-md:py-12">
      <div className="max-w-[1152px] mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-white/8 text-white/60 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/10">
          <span className="w-2 h-2 bg-danger-500 rounded-full inline-block animate-[pulse_2s_infinite]" />
          Limited spots
        </div>
        <h2 className="font-serif text-[40px] font-bold leading-[1.15] -tracking-wide text-white max-md:text-[28px]">
          10 founding partners<span className="text-primary-500 font-serif">.</span> That&apos;s it.
        </h2>
        <p className="text-[17px] text-secondary-500 max-w-[520px] mx-auto mt-4 mb-10">
          We&apos;re opening the program to 10 agencies. You get priority access, direct line to the CEO, and you shape the program with us.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-[700px] mx-auto mb-10">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <div
              key={i}
              className={`rounded-xl border p-4 flex flex-col items-center justify-center min-h-[100px] transition-all ${
                i <= 3
                  ? "border-primary-500/30 bg-primary-500/5"
                  : "border-white/10 bg-white/3 hover:border-white/20"
              }`}
            >
              {i <= 3 ? (
                <>
                  <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center mb-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <span className="text-[11px] text-primary-500 font-medium">Reserved</span>
                </>
              ) : (
                <>
                  <div className="w-10 h-10 rounded-full border border-dashed border-white/20 flex items-center justify-center mb-2">
                    <span className="text-[16px] text-white/30">?</span>
                  </div>
                  <span className="text-[11px] text-white/30">Open</span>
                </>
              )}
            </div>
          ))}
        </div>

        <a
          href="#apply"
          className="inline-flex items-center gap-2 bg-primary-500 text-white font-sans text-[15px] font-semibold px-6 py-3.5 min-h-[52px] rounded-[10px] transition-all duration-200 shadow-[0_1px_2px_0_rgba(32,13,242,.18),0_0_8px_0_rgba(32,13,242,.12)] hover:bg-primary-600 hover:-translate-y-px no-underline"
        >
          Claim your spot &rarr;
        </a>
      </div>
    </section>
  );
}
