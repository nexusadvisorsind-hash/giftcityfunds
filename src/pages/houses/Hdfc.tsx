import { FundHousePage } from "@/components/FundHousePage";

const Hdfc = () => (
  <FundHousePage
    path="/hdfc-gift-city-funds"
    house="HDFC"
    name="HDFC"
    headline="HDFC GIFT City Funds: Developed and Emerging Markets Funds for Resident Indians"
    seoTitle="HDFC GIFT City Funds: 2 Outbound Funds, USD 5,000 Minimum"
    description="HDFC AMC International (IFSC) GIFT City funds: two outbound funds for resident Indians under LRS, developed and emerging markets, from USD 5,000, with sources."
    datePublished="2026-11-02"
    intro={<>HDFC runs its GIFT City funds through <strong className="text-primary">HDFC AMC International (IFSC) Limited</strong>, a wholly owned subsidiary of HDFC AMC. Its retail range is <strong className="text-primary">two outbound funds for resident Indians</strong>, investing in developed and emerging markets, from <strong className="text-primary">USD 5,000</strong>.</>}
    entity={[
      ["Fund management entity", "HDFC AMC International (IFSC) Limited, a wholly owned subsidiary of HDFC Asset Management Company"],
      ["Registration", "Registered with IFSCA as a Fund Management Entity (Retail)"],
      ["Address", "Hiranandani Signature, Block 13-B, Zone 1, GIFT City, Gandhinagar"],
      ["Office opened", "August 2023"],
    ]}
    faqs={[
      { q: "Does HDFC have a GIFT City fund?", a: "Yes. HDFC AMC International (IFSC) runs two retail outbound funds for resident Indians. Its India feeder funds for NRIs and foreign investors are restricted schemes offered only by private placement." },
      { q: "What is the minimum for HDFC's GIFT City funds?", a: "USD 5,000 for the two outbound funds, with top-ups of USD 500." },
      { q: "Can resident Indians invest in HDFC GIFT City funds?", a: "Yes, in the two outbound funds, under the Liberalised Remittance Scheme." },
    ]}
  />
);
export default Hdfc;
