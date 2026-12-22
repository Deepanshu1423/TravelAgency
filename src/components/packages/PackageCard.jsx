import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaMapMarkerAlt,
  FaStar,
  FaWhatsapp,
} from "react-icons/fa";

const formatMoney = (value) => `₹ ${value.toLocaleString("en-IN")}`;

const compactDuration = (item) => {
  const nights = item.nights ?? item.duration.match(/(\d+)\s*Nights?/i)?.[1];
  const days = item.days ?? item.duration.match(/(\d+)\s*Days?/i)?.[1];
  return nights && days ? `${nights}N/${days}D` : item.duration;
};

const routeLabel = (item) => {
  if (item.cardRoute) return item.cardRoute;
  if (!item.route) return item.location;
  const stops = item.route.split(/\s*→\s*/);
  return stops.length > 1 ? `${stops[0]} to ${stops.at(-1)}` : item.route;
};

const departureLabel = (item) => {
  if (item.departureLabel) return item.departureLabel;
  if (!item.departures?.length) return null;
  const months = [...new Set(item.departures.flatMap((departure) =>
    [departure.startDate, departure.endDate].map((date) =>
      new Date(`${date}T00:00:00+05:30`).toLocaleDateString("en-IN", {
        month: "short",
        timeZone: "Asia/Kolkata",
      }),
    ),
  ))];
  return months.join(" – ");
};

const PackageCard = ({ item }) => {
  if (!item) return null;

  const whatsappLink = `https://wa.me/918882128135?text=${encodeURIComponent(
    `Hello Safar Junction, I want to enquire about ${item.title}. Please share package details.`,
  )}`;
  const destination = (item.destination || item.shortTitle || item.location)
    .split(/\s*(?:,|&|–)\s*/)[0];
  const badge = item.badge || (item.featured ? "Featured" : item.type);
  const departure = departureLabel(item);
  const route = routeLabel(item);
  const hasPrice = typeof item.priceValue === "number";
  const hasDiscount = hasPrice && item.originalPrice > item.priceValue;
  const savings = hasDiscount ? item.originalPrice - item.priceValue : 0;

  return (
    <article className="package-poster">
      <Link
        to={`/packages/${item.slug}`}
        className="package-poster__link"
        aria-label={`View ${item.title} package details`}
      >
        <img
          src={item.image}
          alt={item.imageAlt || item.title}
          className="package-poster__image"
          loading="lazy"
          decoding="async"
          width="960"
          height="1280"
        />
        <span className="package-poster__shade" aria-hidden="true" />

        <span className="package-poster__badge">
          {item.featured && <FaCheckCircle aria-hidden="true" />}
          {badge}
        </span>

        <div className="package-poster__masthead" aria-hidden="true">
          <span className="package-poster__brand">Safar Junction</span>
          <span className="package-poster__destination">{destination}</span>
          <span className="package-poster__edition">
            {item.isFestive ? "Christmas & New Year Special" : item.category}
          </span>
        </div>

        <div className="package-poster__content">
          <h3 className="package-poster__title" title={item.title}>
            {item.shortTitle || item.title}
          </h3>

          <span className="package-poster__route" title={route}>
            <FaMapMarkerAlt aria-hidden="true" />
            <span>{route}</span>
          </span>

          <div className="package-poster__meta">
            <span><FaClock aria-hidden="true" />{compactDuration(item)}</span>
            {departure && <span><FaCalendarAlt aria-hidden="true" />{departure}</span>}
            {hasDiscount && (
              <span className="package-poster__saving">
                <strong>{formatMoney(savings)}</strong> OFF
              </span>
            )}
          </div>

          <div className="package-poster__footer">
            <div className="package-poster__pricing">
              <span className="package-poster__price-label">Starting from / person</span>
              <div className="package-poster__prices">
                {hasDiscount && <del>{formatMoney(item.originalPrice)}</del>}
                <strong>{hasPrice ? formatMoney(item.priceValue) : item.price}</strong>
              </div>
            </div>
            {item.rating && (
              <span className="package-poster__rating" aria-label={`Rated ${item.rating} out of 5`}>
                <span aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <FaStar key={index} />)}</span>
                <span>{item.rating}/5</span>
              </span>
            )}
          </div>
          {item.collections?.includes("festive") && (
            <p className="package-poster__price-note">
              {item.priceNote.startsWith("Standard") ? "Standard tariff · festive supplement may apply" : "Festive tariff"} · +5% GST
            </p>
          )}
        </div>
      </Link>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="package-poster__whatsapp"
        aria-label={`Enquire about ${item.title} on WhatsApp`}
        title="Enquire on WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
    </article>
  );
};

export default PackageCard;
