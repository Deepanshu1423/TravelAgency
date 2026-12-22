import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";
import { packagesData } from "../data/packagesData";
import PackageCard from "../components/packages/PackageCard";
import { useTheme } from "../context/useTheme";
import SEO from "../components/common/SEO";
import { buildBreadcrumbSchema, getSiteUrl } from "../utils/seoSchemas";

const Packages = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const siteUrl = getSiteUrl();

  const [searchParams, setSearchParams] = useSearchParams();

  const categories = [
    "All",
    ...new Set(packagesData.map((item) => item.category)),
  ];

  const types = ["All", ...new Set(packagesData.map((item) => item.type))];
  const searchText = searchParams.get("search") || "";
  const selectedCategory = categories.includes(searchParams.get("category")) ? searchParams.get("category") : "All";
  const selectedType = types.find((type) => type.toLowerCase() === searchParams.get("type")?.toLowerCase()) || "All";
  const selectedCollection = ["Regular", "Festive"].includes(searchParams.get("collection")) ? searchParams.get("collection") : "All";

  const updateFilter = (key, value) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (!value || value === "All") next.delete(key);
      else next.set(key, key === "type" ? value.toLowerCase() : value);
      return next;
    }, { replace: true });
  };
  const structuredData = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Packages", path: "/packages" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Safar Junction Travel Packages",
      itemListElement: packagesData.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `${siteUrl}/packages/${item.slug}`,
      })),
    },
  ];

  const filteredPackages = useMemo(() => {
    return packagesData.filter((item) => {
      const searchValue = searchText.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(searchValue) ||
        item.location.toLowerCase().includes(searchValue) ||
        item.category.toLowerCase().includes(searchValue) ||
        item.type.toLowerCase().includes(searchValue);

      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      const matchesType = selectedType === "All" || item.type === selectedType;

      const matchesCollection = selectedCollection === 'All' || (selectedCollection === 'Festive' ? item.isFestive : !item.isFestive);
      return matchesSearch && matchesCategory && matchesType && matchesCollection;
    });
  }, [searchText, selectedCategory, selectedType, selectedCollection]);

  const clearFilters = () => {
    setSearchParams({});
  };

  return (
    <section
      className={`min-h-screen transition ${
        isLight ? "bg-[#F8FAFC]" : "bg-[#FFF8E7]"
      }`}
    >
      <SEO
        title={selectedType === "All" ? "Tour Packages in India and Abroad" : `${selectedType} Tour Packages`}
        description="Browse Safar Junction travel packages including domestic tours, international holidays, pilgrimage yatra, honeymoon trips, family vacations and adventure packages."
        keywords="tour packages, domestic tour packages, international holiday packages, pilgrimage yatra packages, honeymoon packages, family tour packages"
        structuredData={structuredData}
      />
      {/* Top Banner */}
      <div
        className={`relative px-5 pt-32 pb-24 overflow-hidden ${
          isLight ? "bg-[#F8FAFC] text-[#071C2F]" : "bg-[#071C2F] text-white"
        }`}
      >
        <div
          className={`absolute inset-0 bg-cover bg-center ${
            isLight ? "opacity-15" : "opacity-25"
          }`}
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=50')",
          }}
        ></div>

        <div
          className={`absolute inset-0 ${
            isLight
              ? "bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/90 to-[#FFF8E7]/40"
              : "bg-gradient-to-r from-[#071C2F] via-[#071C2F]/90 to-[#071C2F]/40"
          }`}
        ></div>

        <div className="absolute top-20 right-20 w-72 h-72 bg-[#D4AF37]/20 rounded-full blur-3xl"></div>
        <div
          className={`absolute bottom-0 left-10 w-64 h-64 rounded-full blur-3xl ${
            isLight ? "bg-[#071C2F]/10" : "bg-white/10"
          }`}
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <p className="text-[#D4AF37] uppercase tracking-[0.25em] text-sm font-semibold">
            Explore Packages
          </p>

          <h1 className="mt-4 text-4xl md:text-6xl font-bold">
            {selectedType === "All" ? "Find Your Perfect Travel Plan" : `${selectedType} Travel Packages`}
          </h1>

          <p
            className={`mt-5 max-w-2xl leading-8 ${
              isLight ? "text-gray-600" : "text-gray-200"
            }`}
          >
            Browse domestic, international, pilgrimage, honeymoon, family and
            adventure packages crafted for unforgettable journeys.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-5 -mt-10 relative z-20">
        <div
          className={`relative overflow-hidden rounded-[2rem] shadow-2xl border border-[#D4AF37]/30 p-5 md:p-6 ${
            isLight ? "bg-white/95" : "bg-white/90"
          } backdrop-blur-xl`}
        >
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#D4AF37]/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#071C2F]/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Package collection">
              {['All', 'Regular', 'Festive'].map((collection) => <button key={collection} onClick={() => updateFilter("collection", collection)} aria-pressed={selectedCollection === collection} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${selectedCollection === collection ? 'bg-[#071C2F] text-white' : 'bg-[#FFF8E7] text-[#071C2F] hover:bg-[#F1E5BD]'}`}>{collection === 'All' ? 'All Packages' : collection === 'Festive' ? 'Christmas & New Year' : 'Regular Trips'}</button>)}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div className="lg:col-span-2 relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                  type="text"
                  aria-label="Search packages"
                  value={searchText}
                  onChange={(e) => updateFilter("search", e.target.value)}
                  placeholder="Search by package, location or category..."
                  className="w-full pl-11 pr-4 py-3 rounded-full border border-[#D4AF37]/20 outline-none focus:border-[#D4AF37] bg-[#FFF8E7]/70 shadow-sm focus:shadow-md transition text-[#071C2F]"
                />
              </div>

              {/* Category */}
              <select
                value={selectedCategory}
                aria-label="Package category"
                onChange={(e) => updateFilter("category", e.target.value)}
                className="w-full px-4 py-3 rounded-full border border-[#D4AF37]/20 outline-none focus:border-[#D4AF37] bg-[#FFF8E7]/70 shadow-sm focus:shadow-md transition text-[#071C2F]"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "All" ? "All Categories" : category}
                  </option>
                ))}
              </select>

              {/* Type */}
              <select
                value={selectedType}
                aria-label="Travel type"
                onChange={(e) => updateFilter("type", e.target.value)}
                className="w-full px-4 py-3 rounded-full border border-[#D4AF37]/20 outline-none focus:border-[#D4AF37] bg-[#FFF8E7]/70 shadow-sm focus:shadow-md transition text-[#071C2F]"
              >
                {types.map((type) => (
                  <option key={type} value={type}>
                    {type === "All" ? "All Types" : type}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-sm text-gray-600">
                Showing{" "}
                <span className="font-bold text-[#071C2F]">
                  {filteredPackages.length}
                </span>{" "}
                package(s)
              </p>

              {(searchText ||
                selectedCategory !== "All" ||
                selectedType !== "All" || selectedCollection !== "All") && (
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#071C2F] bg-[#FFF8E7] border border-[#D4AF37]/30 px-4 py-2 rounded-full hover:bg-[#D4AF37] hover:text-[#071C2F] transition"
                >
                  <FaTimes />
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-[1600px] mx-auto px-5 py-12 md:py-16">
        {filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPackages.map((item) => (
              <PackageCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="premium-card bg-white rounded-[2rem] p-10 text-center border border-[#D4AF37]/20 shadow-xl">
            <h3 className="text-2xl font-bold text-[#071C2F]">
              No packages found
            </h3>

            <p className="mt-3 text-gray-600">
              Try changing your search or filter options.
            </p>

            <button
              onClick={clearFilters}
              className="shine-btn mt-6 bg-[#071C2F] text-white px-7 py-3 rounded-full font-bold hover:bg-[#D4AF37] hover:text-[#071C2F] transition"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Packages;
