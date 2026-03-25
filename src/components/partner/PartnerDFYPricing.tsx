const checkIcon = (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M2.5 6.5L5 9l4.5-6" stroke="var(--color-primary-500)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const tierIcons = [
  // Eye icon - visitor ID
  <svg key="eye" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  // Eye + send icon - visitor + outbound
  <svg key="send" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  // Zap icon - full stack
  <svg key="zap" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
];

const tiers = [
  {
    name: "Website leads",
    price: "500",
    clientPrice: "1,500",
    margin: "1,000",
    scope: "We identify 20-30% of your client's website visitors by company name. Verified decision-maker contacts for each.",
    features: [
      "Website visitor identification",
      "Company name, industry, pages viewed",
      "Decision-maker contacts (email, phone, LinkedIn)",
      "Monthly report ready to send to your client",
    ],
    highlighted: false,
  },
  {
    name: "Website + Prospection",
    price: "800",
    clientPrice: "2,500",
    margin: "1,700",
    scope: "Everything in Website leads + we contact 500 prospects/month via LinkedIn and email. AI-personalized in the prospect's language.",
    features: [
      "Everything in Website leads",
      "500 prospects contacted/month (LinkedIn + email)",
      "AI-personalized sequences (47% acceptance rate)",
      "Visitor-to-outbound automation",
    ],
    highlighted: true,
  },
  {
    name: "Full stack",
    price: "1,200",
    clientPrice: "4,000",
    margin: "2,800",
    scope: "Everything above + we monitor buying signals: job changes, funding rounds, competitor engagement on LinkedIn. Full strategy.",
    features: [
      "Everything in Website + Prospection",
      "Buying signals: job changes, funding, competitor engagement",
      "Full lead gen strategy with quarterly review",
      "Priority execution and support",
    ],
    highlighted: false,
  },
];

export default function PartnerDFYPricing() {
  return (
    <section id="pricing" className="pt-32 pb-16 max-md:pt-16 max-md:pb-10">
      <div className="max-w-[1152px] mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-serif text-[40px] font-bold leading-[1.15] -tracking-wide text-secondary-950 max-md:text-[28px]">
            Your cost. Your markup. Your margin<span className="text-primary-500 font-serif">.</span>
          </h2>
          <p className="text-[17px] text-secondary-500 max-w-[560px] mx-auto mt-4">
            Fixed monthly price to us. You decide what your client pays. These are suggestions based on what our partners charge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, idx) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-9 max-xs:p-6 flex flex-col ${
                tier.highlighted
                  ? "bg-white border-2 border-primary-500 shadow-[0_8px_24px_rgba(32,13,242,0.08)] relative"
                  : "bg-white border border-secondary-300"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-6">
                  <span className="bg-primary-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Recommended
                  </span>
                </div>
              )}
              <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4">
                {tierIcons[idx]}
              </div>
              <h3 className="text-[20px] font-bold -tracking-wide text-secondary-950 mb-2">
                {tier.name}
              </h3>
              <p className="text-[13px] text-secondary-500 mb-4 leading-snug">{tier.scope}</p>

              <div className="mb-2">
                <span className="text-[13px] text-secondary-500 uppercase tracking-wide font-medium">You pay</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-[36px] font-bold text-secondary-950 -tracking-wide">&euro;{tier.price}</span>
                  <span className="text-secondary-500 text-[15px]">/mo</span>
                </div>
              </div>

              <div className="bg-success-200/60 border border-success-200 rounded-lg px-4 py-3 mb-6">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-secondary-500">Suggested client price</span>
                  <span className="font-semibold text-secondary-800">&euro;{tier.clientPrice}/mo</span>
                </div>
                <div className="flex items-center justify-between text-[13px] mt-1">
                  <span className="text-success-500 font-medium">Your margin</span>
                  <span className="font-bold text-success-500">&euro;{tier.margin}/mo</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[14px] text-secondary-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-500/10">
                      {checkIcon}
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#apply"
                className={`inline-flex items-center justify-center gap-2 font-sans text-[15px] font-semibold px-5 py-3.5 min-h-[52px] rounded-[10px] transition-colors no-underline ${
                  tier.highlighted
                    ? "bg-primary-500 text-white hover:bg-primary-600"
                    : "border border-secondary-300 bg-white text-secondary-700 hover:bg-secondary-100"
                }`}
              >
                Get started &rarr;
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-[14px] text-secondary-500 mt-8">
          One-time setup: &euro;500 (Website leads), &euro;750 (Website + Prospection), &euro;1,000 (Full stack). Suggest &euro;2,000&ndash;5,000 to your client. &bull; Monthly, cancel anytime
        </p>

        {/* How billing works */}
        <div className="mt-12 max-w-[680px] mx-auto bg-secondary-100 border border-secondary-300 rounded-2xl p-8">
          <h3 className="text-[18px] font-bold -tracking-wide text-secondary-950 mb-4 text-center">
            How billing works
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-8 h-8 rounded-full bg-primary-500/10 text-primary-500 text-[14px] font-bold flex items-center justify-center mx-auto mb-2">1</div>
              <p className="text-[14px] text-secondary-700 font-medium">You set your own price</p>
              <p className="text-[13px] text-secondary-500 mt-1">Your client, your pricing.</p>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 rounded-full bg-primary-500/10 text-primary-500 text-[14px] font-bold flex items-center justify-center mx-auto mb-2">2</div>
              <p className="text-[14px] text-secondary-700 font-medium">You invoice your client</p>
              <p className="text-[13px] text-secondary-500 mt-1">Direct relationship. Your contract.</p>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 rounded-full bg-primary-500/10 text-primary-500 text-[14px] font-bold flex items-center justify-center mx-auto mb-2">3</div>
              <p className="text-[14px] text-secondary-700 font-medium">You pay us the base fee</p>
              <p className="text-[13px] text-secondary-500 mt-1">Keep 100% of the margin. No rev share.</p>
            </div>
          </div>
        </div>

        {/* Revenue examples */}
        <div className="mt-16 max-w-[760px] mx-auto">
          <h3 className="font-serif text-[28px] font-bold -tracking-wide text-secondary-950 text-center mb-8 max-md:text-[22px]">
            What you could earn<span className="text-primary-500 font-serif">.</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { clients: "3 clients", tier: "Website leads", fee: "500", total: "1,500", margin: "3,000" },
              { clients: "5 clients", tier: "Website + Prospection", fee: "800", total: "4,000", margin: "8,500" },
              { clients: "10 clients", tier: "mixed tiers", fee: "avg 800", total: "8,000", margin: "17,000+" },
            ].map((s) => (
              <div key={s.clients} className="bg-white border border-secondary-300 rounded-xl p-5 text-center">
                <div className="text-[14px] font-semibold text-secondary-950 mb-3">{s.clients}</div>
                <div className="text-[13px] text-secondary-500 mb-1">on {s.tier}</div>
                <div className="border-t border-secondary-300 pt-3 mt-3">
                  <div className="text-[13px] text-secondary-500">You pay us</div>
                  <div className="text-[16px] font-bold text-secondary-800">&euro;{s.total}/mo</div>
                </div>
                <div className="mt-2">
                  <div className="text-[13px] text-success-500 font-medium">Your margin</div>
                  <div className="text-[22px] font-bold text-success-500">&euro;{s.margin}/mo</div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-[13px] text-secondary-500 mt-4">
            That&apos;s on top of what you charge for setup (EUR 2,000-5,000 per client).
          </p>
        </div>
      </div>
    </section>
  );
}
