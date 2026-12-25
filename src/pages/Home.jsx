import Hero from "../components/home/Hero";
import FeaturedPackages from "../components/home/FeaturedPackages";
import WhyChooseUs from "../components/home/WhyChooseUs";
import DestinationsShowcase from "../components/home/DestinationsShowcase";
import Testimonials from "../components/home/Testimonials";
import ClientMemories from "../components/home/ClientMemories";
import CTA from "../components/home/CTA";
import SEO from "../components/common/SEO";
import { buildOrganizationSchema, getSiteUrl } from "../utils/seoSchemas";

const Home = () => {
  const siteUrl = getSiteUrl();
  const structuredData = [
    buildOrganizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Safar Junction",
      url: siteUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/packages?search={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ];

  return (
    <>
      <SEO
        title="Best Travel Agency for Tour Packages in India"
        description="Safar Junction offers domestic tours, international holidays, honeymoon packages, pilgrimage trips and custom travel plans from Noida, India."
        keywords="Safar Junction, travel agency in Noida, tour packages India, honeymoon packages, international tour packages, pilgrimage packages"
        structuredData={structuredData}
      />
      <Hero />
      <FeaturedPackages />
      <WhyChooseUs />
      <DestinationsShowcase />
      <ClientMemories />
      <Testimonials />
      <CTA />
    </>
  );
};

export default Home;
