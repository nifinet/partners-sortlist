const problems = [
  {
    text: "Your clients ask for leads. You say no.",
    sub: "You don't have lead gen in-house. So the revenue goes to someone who does.",
  },
  {
    text: "Your clients spend on marketing. They don't know who shows up.",
    sub: "98% of website visitors leave without a trace. Your client has no idea which companies visited.",
  },
  {
    text: "Projects end. Lead gen retainers don't.",
    sub: "If you can offer this, your clients stay. That's EUR 1,500-4,000/mo in recurring revenue you're not capturing.",
  },
];

export default function PartnerProblem() {
  return (
    <section className="pt-32 pb-16 max-md:pt-16 max-md:pb-10">
      <div className="max-w-[1152px] mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-serif text-[40px] font-bold leading-[1.15] -tracking-wide text-secondary-950 max-md:text-[28px]">
            Your clients want leads<span className="text-primary-500 font-serif">.</span>{" "}
            You can&apos;t deliver them. Yet.
          </h2>
        </div>
        <div className="mx-auto max-w-[680px] space-y-6">
          {problems.map((p, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-danger-500/10 text-danger-500 text-sm font-bold">
                {i + 1}
              </span>
              <div>
                <p className="text-[17px] font-semibold text-secondary-950">{p.text}</p>
                <p className="text-[15px] text-secondary-500 mt-1">{p.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
