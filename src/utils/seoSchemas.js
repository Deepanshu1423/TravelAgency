const SITE_NAME = "Safar Junction";
const DEFAULT_SITE_URL = "https://www.safarjunction.in";

export const getSiteUrl = () => {
  const envUrl = import.meta.env.VITE_SITE_URL;
  return (envUrl || DEFAULT_SITE_URL).replace(/\/$/, "");
};

export const buildOrganizationSchema = () => {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_NAME,
    url: siteUrl,
    logo: `${siteUrl}/logo/safar-logo.jpeg`,
    image: `${siteUrl}/logo/safar-logo.jpeg`,
    telephone: "+91 88821 28135",
    email: "safarjunction88@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Noida sector 16",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201301",
      addressCountry: "IN",
    },
    areaServed: ["India", "Dubai", "Maldives"],
    sameAs: [
      "https://www.facebook.com/profile.php?id=61593336815740",
      "https://www.instagram.com/safarjunction_?igsh=eTl2M2t1ZHRuM3k4",
    ],
  };
};

export const buildBreadcrumbSchema = (items) => {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
};
