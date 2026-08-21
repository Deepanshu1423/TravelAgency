import SEO from "../components/common/SEO";
import { useTheme } from "../context/useTheme";
import { buildBreadcrumbSchema } from "../utils/seoSchemas";

const sections = [
  {
    title: "1. About Safar Junction",
    body: "Safar Junction provides an online platform that allows users to search, compare, and book travel services including flights, hotels, transportation, and travel packages offered by third-party providers. Safar Junction acts as an intermediary between customers and travel service providers.",
  },
  {
    title: "2. Eligibility",
    intro: "By using this platform you confirm that:",
    items: [
      "You are at least 18 years old.",
      "You have the legal capacity to enter into binding agreements.",
      "All information provided by you is accurate and complete.",
    ],
  },
  {
    title: "3. Booking and Payments",
    intro: "When you make a booking through Safar Junction:",
    items: [
      "You agree to pay the full amount displayed at checkout or confirmed by Safar Junction.",
      "30% of the total booking amount must be paid at the time of booking.",
      "The remaining 70% of the total booking amount must be paid at the time of pickup.",
      "Prices may include taxes, service fees, or third-party charges.",
      "Payment must be completed through approved payment methods.",
    ],
    note: "Bookings are confirmed only after successful payment of the required booking amount and issuance of booking confirmation.",
  },
  {
    title: "4. Pricing and Availability",
    body: "Prices and availability are provided by third-party travel suppliers and may change without notice. Safar Junction does not guarantee availability of flights or hotels until booking confirmation, or price stability before payment completion.",
  },
  {
    title: "5. Changes and Modifications",
    body: "Airlines, hotels, or travel providers may modify schedules, services, or availability. Safar Junction is not responsible for operational changes made by third-party providers but will assist customers in resolving issues where possible.",
  },
  {
    title: "6. User Responsibilities",
    intro: "Users agree not to:",
    items: [
      "Use the platform for fraudulent bookings",
      "Attempt unauthorized access to system features",
      "Use automated scripts or bots to scrape data",
      "Violate any applicable laws",
    ],
  },
  {
    title: "7. Intellectual Property",
    body: "All content including logos, design, text, graphics, and software is the property of Safar Junction or its licensors and protected by intellectual property laws.",
  },
  {
    title: "8. Limitation of Liability",
    intro: "Safar Junction shall not be liable for:",
    items: [
      "Cancellations or delays caused by airlines or hotels",
      "Acts of force majeure including natural disasters or government restrictions",
      "Losses resulting from third-party service failures",
    ],
    note: "Our liability is limited to the amount paid for the booking.",
  },
  {
    title: "9. Governing Law",
    body: "These terms are governed by the laws of the jurisdiction in which Safar Junction operates. Any disputes will be subject to the exclusive jurisdiction of the applicable courts.",
  },
];

const TermsAndConditions = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const structuredData = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms-and-conditions" },
  ]);

  return (
    <section className={isLight ? "bg-[#F8FAFC]" : "bg-[#FFF8E7]"}>
      <SEO
        title="Terms and Conditions"
        description="Read the Safar Junction terms and conditions for eligibility, bookings, payments, pricing, availability, customer responsibilities, and liability."
        keywords="Safar Junction terms and conditions, travel booking terms, tour package payment terms"
        structuredData={[structuredData]}
      />

      <div
        className={`relative px-5 pt-32 pb-20 overflow-hidden ${
          isLight ? "bg-[#F8FAFC] text-[#071C2F]" : "bg-[#071C2F] text-white"
        }`}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=60')",
          }}
        ></div>
        <div
          className={`absolute inset-0 ${
            isLight
              ? "bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/90 to-[#FFF8E7]/50"
              : "bg-gradient-to-r from-[#071C2F] via-[#071C2F]/90 to-[#071C2F]/50"
          }`}
        ></div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <p className="text-[#D4AF37] uppercase tracking-[0.25em] text-sm font-semibold">
            Legal
          </p>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold">
            Terms & Conditions
          </h1>
          <p
            className={`mt-5 max-w-3xl leading-8 ${
              isLight ? "text-gray-600" : "text-gray-200"
            }`}
          >
            Please read these terms carefully before booking travel services
            through Safar Junction.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 py-14">
        <div className="bg-white rounded-[2rem] border border-[#D4AF37]/20 shadow-xl p-6 md:p-10 text-[#071C2F]">
          <div className="mb-8 rounded-2xl bg-[#FFF8E7] border border-[#D4AF37]/30 p-5">
            <p className="text-sm uppercase tracking-[0.2em] font-semibold text-[#D4AF37]">
              Payment Policy
            </p>
            <p className="mt-2 text-lg font-bold">
              Pay 30% at booking and the remaining 70% at pickup.
            </p>
          </div>

          <div className="space-y-9">
            {sections.map((section) => (
              <article key={section.title}>
                <h2 className="text-2xl font-bold">{section.title}</h2>

                {section.body && (
                  <p className="mt-4 leading-7 text-gray-600">{section.body}</p>
                )}

                {section.intro && (
                  <p className="mt-4 leading-7 text-gray-600">
                    {section.intro}
                  </p>
                )}

                {section.items && (
                  <ul className="mt-4 grid gap-2 text-gray-600 list-disc pl-5">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {section.note && (
                  <p className="mt-4 leading-7 text-gray-600">
                    {section.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsAndConditions;
