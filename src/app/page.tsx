import type { Metadata } from "next";
import PartnerNavbar from "@/components/partner/PartnerNavbar";
import PartnerHero from "@/components/partner/PartnerHero";
import PartnerProblem from "@/components/partner/PartnerProblem";
import PartnerPaths from "@/components/partner/PartnerPaths";
import PartnerDFYPricing from "@/components/partner/PartnerDFYPricing";
import PartnerReportMock from "@/components/partner/PartnerReportMock";
import PartnerHowItWorks from "@/components/partner/PartnerHowItWorks";
import PartnerSoftware from "@/components/partner/PartnerSoftware";
import PartnerBenefits from "@/components/partner/PartnerBenefits";
import PartnerFounders from "@/components/partner/PartnerFounders";
import PartnerFAQ from "@/components/partner/PartnerFAQ";
import PartnerCTA from "@/components/partner/PartnerCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sortlist Partner Program — We find leads for your clients. You send the invoice.",
  description:
    "Earn 20% recurring commissions or resell done-for-you lead generation under your brand. White-label website visitor identification and outbound prospection for your clients.",
};

export default function Home() {
  return (
    <>
      <PartnerNavbar />
      <PartnerHero />
      <PartnerProblem />
      <PartnerPaths />
      <PartnerDFYPricing />
      <PartnerReportMock />
      <PartnerHowItWorks />
      <PartnerSoftware />
      <PartnerBenefits />
      <PartnerFounders />
      <PartnerFAQ />
      <PartnerCTA />
      <Footer />
    </>
  );
}
