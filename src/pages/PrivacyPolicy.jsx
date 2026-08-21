import SEO from "../components/common/SEO";
import { useTheme } from "../context/useTheme";
import { buildBreadcrumbSchema } from "../utils/seoSchemas";

const sections = [
  {
    title: "1. Information We Collect",
    groups: [
      {
        heading: "Personal Information",
        items: [
          "Name",
          "Email address",
          "Phone number",
          "Passport details, when required for bookings",
        ],
      },
      {
        heading: "Booking Information",
        items: [
          "Travel dates",
          "Destinations",
          "Flight preferences",
          "Hotel selections",
        ],
      },
      {
        heading: "Technical Information",
        items: [
          "IP address",
          "Browser type",
          "Device information",
          "Cookies and usage data",
        ],
      },
    ],
  },
  {
    title: "2. How We Use Your Information",
    items: [
      "Process travel bookings",
      "Provide customer support",
      "Send booking confirmations",
      "Improve platform functionality",
      "Personalize travel recommendations",
      "Send marketing communications only if you opt in",
    ],
  },
  {
    title: "3. Sharing Information",
    intro: "Your data may be shared with:",
    items: [
      "Airlines",
      "Hotels",
      "Payment processors",
      "Travel service providers",
    ],
    note: "Only the necessary information required to complete your booking is shared.",
  },
  {
    title: "4. Data Security",
    body: "We implement industry-standard security measures including encryption and secure payment processing to protect your personal information. However, no system can guarantee absolute security.",
  },
  {
    title: "5. Cookies",
    items: [
      "Improve website performance",
      "Remember user preferences",
      "Analyze site usage",
    ],
    note: "Users may control cookies through browser settings.",
  },
  {
    title: "6. Data Retention",
    body: "We retain personal data only as long as necessary to provide services and comply with legal obligations.",
  },
  {
    title: "7. Your Rights",
    items: [
      "Access your data",
      "Request corrections",
      "Request deletion of personal data",
      "Withdraw consent",
    ],
  },
];

const PrivacyPolicy = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const structuredData = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <section className={isLight ? "bg-[#F8FAFC]" : "bg-[#FFF8E7]"}>
      <SEO
        title="Privacy Policy"
        description="Read the Safar Junction privacy policy to understand what information is collected, how it is used, how data is shared, and your privacy rights."
        keywords="Safar Junction privacy policy, travel agency privacy policy, booking data privacy"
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
              "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=60')",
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
            Privacy Policy
          </h1>
          <p
            className={`mt-5 max-w-3xl leading-8 ${
              isLight ? "text-gray-600" : "text-gray-200"
            }`}
          >
            This policy explains how Safar Junction collects, uses, shares, and
            protects information provided by customers using our travel services.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 py-14">
        <div className="bg-white rounded-[2rem] border border-[#D4AF37]/20 shadow-xl p-6 md:p-10 text-[#071C2F]">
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

                {section.groups?.map((group) => (
                  <div key={group.heading} className="mt-5">
                    <h3 className="font-bold text-[#D4AF37]">
                      {group.heading}
                    </h3>
                    <ul className="mt-3 grid gap-2 text-gray-600 list-disc pl-5">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}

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

export default PrivacyPolicy;
