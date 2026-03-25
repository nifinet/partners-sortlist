export default function PartnerReportMock() {
  return (
    <section className="pt-16 pb-16 max-md:pt-10 max-md:pb-10">
      <div className="max-w-[1152px] mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="font-serif text-[32px] font-bold leading-[1.15] -tracking-wide text-secondary-950 max-md:text-[24px]">
            This is what your client sees every month<span className="text-primary-500 font-serif">.</span>
          </h2>
          <p className="text-[15px] text-secondary-500 mt-3">A white-label report under your brand. You forward it. Done.</p>
        </div>

        {/* Mock report */}
        <div className="max-w-[600px] mx-auto bg-white border border-secondary-300 rounded-2xl shadow-sm overflow-hidden">
          {/* Report header */}
          <div className="bg-secondary-100 border-b border-secondary-300 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-secondary-300 flex items-center justify-center text-[11px] font-bold text-secondary-600">YA</div>
              <div>
                <div className="text-[13px] font-semibold text-secondary-800">Your Agency Name</div>
                <div className="text-[11px] text-secondary-500">Monthly Pipeline Report</div>
              </div>
            </div>
            <div className="text-[12px] text-secondary-500">March 2026</div>
          </div>

          {/* Report body */}
          <div className="p-6 space-y-5">
            {/* KPI row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Companies identified", value: "143", change: "+22%" },
                { label: "Prospects contacted", value: "487", change: "" },
                { label: "Reply rate", value: "11.4%", change: "+2.1pp" },
              ].map((kpi) => (
                <div key={kpi.label} className="bg-secondary-100 border border-secondary-300 rounded-lg p-3 text-center">
                  <div className="text-[22px] font-bold text-secondary-950">{kpi.value}</div>
                  <div className="text-[11px] text-secondary-500 mt-0.5">{kpi.label}</div>
                  {kpi.change && (
                    <div className="text-[10px] font-semibold text-success-500 mt-1">{kpi.change} vs last month</div>
                  )}
                </div>
              ))}
            </div>

            {/* Top meetings */}
            <div>
              <div className="text-[12px] font-semibold text-secondary-500 uppercase tracking-wide mb-2">Top leads this month</div>
              <div className="space-y-1.5">
                {[
                  { company: "Deloitte Belgium", role: "Head of Digital", status: "Replied" },
                  { company: "BMW Group", role: "Marketing Director", status: "Website visit" },
                  { company: "Proximus", role: "VP Partnerships", status: "Replied" },
                  { company: "Belfius", role: "CMO", status: "Contacted" },
                  { company: "Colruyt Group", role: "Head of Innovation", status: "Website visit" },
                ].map((meeting) => (
                  <div key={meeting.company} className="flex items-center gap-3 px-3 py-2 bg-secondary-100 border border-secondary-300 rounded-lg text-[12px]">
                    <div className="w-6 h-6 rounded bg-secondary-300 flex items-center justify-center text-[9px] font-bold text-secondary-600 shrink-0">
                      {meeting.company.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="font-semibold text-secondary-800">{meeting.company}</span>
                      <span className="text-secondary-400 ml-2">{meeting.role}</span>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-sm shrink-0 ${
                      meeting.status === "Replied" ? "bg-success-200 text-success-500" : meeting.status === "Website visit" ? "bg-primary-50 text-primary-500" : "bg-secondary-200 text-secondary-600"
                    }`}>
                      {meeting.status}
                    </span>
                  </div>
                ))}
                <div className="text-center text-[11px] text-secondary-400 pt-1">+ 138 more leads this month</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
