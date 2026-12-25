import ClientMemories from "../components/home/ClientMemories";
import SEO from "../components/common/SEO";
import { clientPhotos } from "../data/clientPhotos";
import { buildBreadcrumbSchema } from "../utils/seoSchemas";

const Gallery = () => {
  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Gallery", path: "/gallery" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ImageGallery",
      name: "Safar Junction Traveller Gallery",
      description: "Real travel memories shared by the Safar Junction family.",
      image: clientPhotos.map((photo) => photo.image),
    },
  ];

  return (
    <div className="theme-section min-h-screen pt-24">
      <SEO
        title="Travel Gallery"
        description="Explore real Safar Junction traveller photos in our animated photo wall, with unforgettable holiday moments and memories from our journeys together."
        keywords="Safar Junction gallery, traveller photos, holiday photos, travel memories"
        structuredData={structuredData}
      />
      <h1 className="sr-only">Safar Junction Travel Gallery</h1>
      <ClientMemories showGalleryLink={false} />
    </div>
  );
};

export default Gallery;
