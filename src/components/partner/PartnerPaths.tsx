const checkIcon = (
  <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
    <path d="M2.5 6.5L5 9l4.5-6" stroke="var(--color-primary-500)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function PartnerPaths() {
  return (
    <section className="bg-secondary-100 pt-32 pb-16 max-md:pt-16 max-md:pb-10">
      <div className="max-w-[1152px] mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-serif text-[40px] font-bold leading-[1.15] -tracking-wide text-secondary-950 max-md:text-[28px]">
            Choose your path<span className="text-primary-500 font-serif">.</span>
          </h2>
          <p className="text-[17px] text-secondary-500 max-w-[500px] mx-auto mt-4">
            Two ways to grow your agency with Sortlist. Pick one or combine both.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[920px] mx-auto">
          {/* Card 1: Done-for-You */}
          <div className="bg-white border-2 border-primary-500 rounded-2xl p-9 max-xs:p-6 flex flex-col relative shadow-[0_8px_24px_rgba(32,13,242,0.08)]">
            <div className="absolute -top-3 left-6">
              <span className="bg-primary-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                Most popular
              </span>
            </div>
            {/* Mini dashboard mockup */}
            <div className="bg-secondary-100 border border-secondary-300 rounded-[10px] p-3.5 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-semibold text-secondary-500 uppercase tracking-wide">Your partner dashboard</span>
                <span className="text-[10px] text-secondary-400">March 2026</span>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-2">
                <div className="bg-white border border-secondary-300 rounded-md p-2 text-center">
                  <div className="text-[16px] font-bold text-secondary-950">4</div>
                  <div className="text-[9px] text-secondary-400">Active clients</div>
                </div>
                <div className="bg-white border border-secondary-300 rounded-md p-2 text-center">
                  <div className="text-[16px] font-bold text-success-500">&euro;6,800</div>
                  <div className="text-[9px] text-secondary-400">Your margin/mo</div>
                </div>
                <div className="bg-white border border-secondary-300 rounded-md p-2 text-center">
                  <div className="text-[16px] font-bold text-secondary-950">312</div>
                  <div className="text-[9px] text-secondary-400">Leads generated</div>
                </div>
              </div>
              {[
                { name: "Client A", status: "Running", leads: "87 leads" },
                { name: "Client B", status: "Running", leads: "143 leads" },
                { name: "Client C", status: "Setup", leads: "pending" },
              ].map((c) => (
                <div key={c.name} className="flex items-center gap-2 py-1.5 px-2 rounded-md text-[11px] mb-1 bg-white border border-secondary-300 text-secondary-800">
                  <div className="w-[18px] h-[18px] rounded bg-primary-50 text-primary-500 text-[9px] font-bold flex items-center justify-center shrink-0">{c.name.slice(-1)}</div>
                  <span className="font-semibold flex-1">{c.name}</span>
                  <span className="text-secondary-400 text-[10px]">{c.leads}</span>
                  <span className={`text-[9px] font-semibold py-0.5 px-1.5 rounded-sm shrink-0 ${c.status === "Running" ? "bg-success-200 text-success-500" : "bg-primary-50 text-primary-500"}`}>{c.status}</span>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <h3 className="text-[24px] font-bold -tracking-wide text-secondary-950 mb-2">
                We do the work. You bill the client.
              </h3>
              <p className="text-[15px] text-secondary-500 leading-relaxed">
                Website visitor intelligence, outbound prospection, or both. We run it for your clients. You charge what you want. EUR 1,000 to 2,800 margin per client, per month.
              </p>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {[
                "Website visitor tracking, outbound, or both. We handle it.",
                "Your client sees your name on everything.",
                "EUR 1,000-2,800/month per client in your pocket.",
                "First results within 2 weeks.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-secondary-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-500/10">
                    {checkIcon}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 bg-primary-500 text-white font-sans text-[15px] font-semibold px-5 py-3.5 min-h-[52px] rounded-[10px] transition-colors hover:bg-primary-600 no-underline"
            >
              See pricing &rarr;
            </a>
          </div>

          {/* Card 2: Software Referral */}
          <div className="bg-white border border-secondary-300 rounded-2xl p-9 max-xs:p-6 flex flex-col">
            {/* License dashboard mockup */}
            <div className="bg-secondary-100 border border-secondary-300 rounded-[10px] p-3.5 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-semibold text-secondary-500 uppercase tracking-wide">Your referred licenses</span>
                <span className="flex items-center gap-1 text-[10px] font-semibold text-success-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-success-500" />
                  6 active
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-2">
                <div className="bg-white border border-secondary-300 rounded-md p-2 text-center">
                  <div className="text-[16px] font-bold text-secondary-950">6</div>
                  <div className="text-[9px] text-secondary-400">Licenses</div>
                </div>
                <div className="bg-white border border-secondary-300 rounded-md p-2 text-center">
                  <div className="text-[16px] font-bold text-success-500">&euro;847</div>
                  <div className="text-[9px] text-secondary-400">Your cut/mo</div>
                </div>
                <div className="bg-white border border-secondary-300 rounded-md p-2 text-center">
                  <div className="text-[16px] font-bold text-secondary-950">20%</div>
                  <div className="text-[9px] text-secondary-400">Commission</div>
                </div>
              </div>
              {[
                { company: "TechCorp GmbH", plan: "Full stack", commission: "€199/mo", status: "Active" },
                { company: "Studio Digital", plan: "Website leads", commission: "€79/mo", status: "Active" },
                { company: "Bright Agency", plan: "Website + Prospection", commission: "€99/mo", status: "Active" },
              ].map((l) => (
                <div key={l.company} className="flex items-center gap-2 py-1.5 px-2 rounded-md text-[11px] mb-1 bg-white border border-secondary-300 text-secondary-800">
                  <div className="w-[18px] h-[18px] rounded bg-secondary-200 flex items-center justify-center text-[9px] font-bold text-secondary-500 shrink-0">{l.company.charAt(0)}</div>
                  <span className="font-semibold flex-1">{l.company}</span>
                  <span className="text-secondary-400 text-[10px]">{l.plan}</span>
                  <span className="text-[10px] font-semibold text-success-500 shrink-0">{l.commission}</span>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <h3 className="text-[24px] font-bold -tracking-wide text-secondary-950 mb-2">
                Refer a client. Earn 20% every month.
              </h3>
              <p className="text-[15px] text-secondary-500 leading-relaxed">
                Know a company that needs lead gen tools? Introduce them. You get 20% of what they pay, every month, forever.
              </p>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {[
                "20% lifetime recurring commission",
                "Free partner account included",
                "Co-branding & partner directory",
                "Zero effort. Just refer and earn.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-secondary-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-500/10">
                    {checkIcon}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#software"
              className="inline-flex items-center justify-center gap-2 border border-secondary-300 bg-white text-secondary-700 font-sans text-[15px] font-semibold px-5 py-3.5 min-h-[52px] rounded-[10px] transition-colors hover:bg-secondary-100 no-underline"
            >
              Learn more &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
