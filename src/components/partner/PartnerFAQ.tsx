"use client";

import { useState } from "react";

const items = [
  {
    q: "What does 'Done-for-You' include exactly?",
    a: "We define your client's ICP, write the outbound sequences, set up the campaigns, configure visitor identification, monitor intent signals, and optimize. You get a monthly report with meetings booked and campaign metrics. Forward it to your client as-is.",
  },
  {
    q: "Will you ever contact my clients directly?",
    a: "No. Contractual non-solicitation clause. Any client introduced through the partner program is yours. If they contact us, we redirect to you.",
  },
  {
    q: "Can I do both software referral AND done-for-you?",
    a: "Yes. Some partners refer clients to the tools directly (20% commission) and use done-for-you for others. The two are independent and combinable.",
  },
  {
    q: "What results can I expect?",
    a: "Depends on industry and ICP. Average: 15-30 qualified meetings per month for a typical B2B client. 47% LinkedIn acceptance rate, 12% reply rate. First results within 2-3 weeks.",
  },
  {
    q: "How quickly can I start earning?",
    a: "Application to first campaign live: about one week. First client up and running within 48 hours of onboarding.",
  },
  {
    q: "Is there a minimum commitment?",
    a: "No. Month-to-month. Start with one client. Cancel anytime, no penalties.",
  },
  {
    q: "What tools do you use behind the scenes?",
    a: "A proprietary stack combining AI outbound automation, website visitor identification, a 450M contact database, and buyer intent signals. Everything is white-labeled. Your client never sees our tools or brand.",
  },
];

export default function PartnerFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="pt-32 pb-16 max-md:pt-16 max-md:pb-10">
      <div className="mx-auto max-w-[1152px] px-6">
        <div className="mb-12 text-center max-md:mb-8">
          <h2 className="font-serif text-[40px] font-bold leading-tight text-secondary-950 max-md:text-[28px]">
            Frequently asked questions
            <span className="text-primary-500">.</span>
          </h2>
        </div>

        <div className="mx-auto max-w-[760px] space-y-3">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="rounded-xl border border-secondary-300 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[16px] font-semibold text-secondary-950 max-md:px-5 max-md:py-4 max-md:text-[15px]"
                >
                  {item.q}
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-secondary-300 text-lg leading-none text-secondary-500 transition-transform duration-200"
                    style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                  >
                    +
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-200"
                  style={{
                    maxHeight: isOpen ? "300px" : "0px",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <p className="px-6 pb-5 text-[15px] leading-relaxed text-secondary-500 max-md:px-5">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
