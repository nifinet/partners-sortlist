const products = [
  {
    name: "Overloop",
    description: "AI outbound. LinkedIn + email sequences, 450M contact database.",
    earn: "20% of MRR",
  },
  {
    name: "Sortlist Radar",
    description: "Website visitor identification. See which companies visit, get decision-maker contacts.",
    earn: "20% of MRR",
  },
  {
    name: "Sortlist Signals",
    description: "Buyer intent signals. Job changes, funding rounds, competitor engagement on LinkedIn.",
    earn: "20% of MRR",
  },
];

export default function PartnerSoftware() {
  return (
    <section id="software" className="pt-32 pb-16 max-md:pt-16 max-md:pb-10">
      <div className="max-w-[1152px] mx-auto px-6">
        <div className="max-w-[760px] mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 bg-primary-50 text-primary-500 text-sm font-medium px-4 py-1.5 rounded-full border border-primary-200 mb-6">
              Software Commission
            </span>
            <h2 className="font-serif text-[32px] font-bold leading-[1.15] -tracking-wide text-secondary-950 max-md:text-[24px]">
              Prefer to keep it simple<span className="text-primary-500 font-serif">?</span>
            </h2>
            <p className="text-[17px] text-secondary-500 mt-3">
              Refer clients to our tools. Earn 20% recurring commission. Forever.
            </p>
          </div>

          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.name}
                className="flex items-center gap-4 bg-white border border-secondary-300 rounded-xl px-6 py-4 max-sm:flex-col max-sm:items-start max-sm:gap-2"
              >
                <div className="flex-1 min-w-0">
                  <h4 className="text-[16px] font-semibold text-secondary-950">{product.name}</h4>
                  <p className="text-[14px] text-secondary-500 mt-0.5">{product.description}</p>
                </div>
                <div className="shrink-0 bg-success-200/60 text-success-500 text-[14px] font-semibold px-3 py-1.5 rounded-lg">
                  {product.earn}
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[14px] text-secondary-500 mt-6">
            Commission is recurring and lifetime. Refer once, earn forever. Free partner account included.
          </p>
        </div>
      </div>
    </section>
  );
}
