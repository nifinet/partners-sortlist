const steps = [
  {
    number: "1",
    title: "You apply",
    description: "15-minute call. We learn about your agency and your clients.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-500">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><line x1="20" y1="8" x2="20" y2="14" /><line x1="23" y1="11" x2="17" y2="11" />
      </svg>
    ),
  },
  {
    number: "2",
    title: "We set up",
    description: "We configure strategy, campaigns, and tools under your brand. Live in 48 hours.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-500">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    number: "3",
    title: "You earn",
    description: "Your clients get meetings. You send the invoice. Recurring revenue every month.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-500">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
];

export default function PartnerHowItWorks() {
  return (
    <section className="bg-secondary-100 pt-32 pb-16 max-md:pt-16 max-md:pb-10">
      <div className="max-w-[1152px] mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-serif text-[40px] font-bold leading-[1.15] -tracking-wide text-secondary-950 max-md:text-[28px]">
            How it works<span className="text-primary-500 font-serif">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-secondary-300 rounded-2xl p-9 max-xs:p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-primary-500 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
            >
              <div className="w-14 h-14 rounded-full bg-primary-500/10 flex items-center justify-center mb-6">
                {step.icon}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[13px] font-bold text-primary-500 bg-primary-50 w-6 h-6 rounded-full flex items-center justify-center">
                  {step.number}
                </span>
                <h3 className="text-[22px] font-bold -tracking-wide text-secondary-950">
                  {step.title}
                </h3>
              </div>
              <p className="text-[15px] text-secondary-500 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
