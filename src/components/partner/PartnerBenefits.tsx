const benefits = [
  {
    title: "Your name on everything",
    description: "Your client sees your brand. Reports, emails, campaigns. We don't exist as far as they know.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
    ),
  },
  {
    title: "You do nothing",
    description: "We handle the prospection, the messages, the follow-ups. You get a monthly report to send to your client.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" /></svg>
    ),
  },
  {
    title: "A person you can call",
    description: "Not a chatbot. A partner manager who knows your clients and helps you grow.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
    ),
  },
  {
    title: "We never steal your clients",
    description: "It's in the contract. We don't contact your clients. They're yours.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
    ),
  },
  {
    title: "No risk",
    description: "Monthly. Cancel anytime. Try it with one client first. Scale when you see results.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
    ),
  },
  {
    title: "Try it on yourself first",
    description: "Free account. Use the tools for your own agency before you sell them to clients.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>
    ),
  },
];

export default function PartnerBenefits() {
  return (
    <section className="bg-secondary-100 pt-32 pb-16 max-md:pt-16 max-md:pb-10">
      <div className="max-w-[1152px] mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-serif text-[40px] font-bold leading-[1.15] -tracking-wide text-secondary-950 max-md:text-[28px]">
            What you get<span className="text-primary-500 font-serif">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="bg-white border border-secondary-300 rounded-2xl p-9 max-xs:p-6 flex flex-col transition-all duration-300 hover:border-primary-500 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-5 text-primary-500">
                {b.icon}
              </div>
              <h3 className="text-[18px] font-bold -tracking-wide text-secondary-950 mb-2">
                {b.title}
              </h3>
              <p className="text-[15px] text-secondary-500 leading-relaxed">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
