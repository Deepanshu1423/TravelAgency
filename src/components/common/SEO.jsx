import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSiteUrl } from "../../utils/seoSchemas";

const SITE_NAME = "Safar Junction";
const DEFAULT_IMAGE = "/logo/safar-logo.jpeg";

const upsertMeta = (selector, attributes) => {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
};

const upsertLink = (rel, href) => {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
};

const removeStructuredData = () => {
  document
    .querySelectorAll('script[data-seo-json="true"]')
    .forEach((element) => element.remove());
};

const addStructuredData = (items) => {
  removeStructuredData();

  items.filter(Boolean).forEach((item) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.seoJson = "true";
    script.textContent = JSON.stringify(item);
    document.head.appendChild(script);
  });
};

const SEO = ({
  title,
  description,
  keywords,
  image = DEFAULT_IMAGE,
  type = "website",
  structuredData = [],
}) => {
  const location = useLocation();

  useEffect(() => {
    const siteUrl = getSiteUrl();
    const pageTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    const canonicalUrl = `${siteUrl}${location.pathname}`;
    const imageUrl = image.startsWith("http") ? image : `${siteUrl}${image}`;

    document.title = pageTitle;
    upsertMeta('meta[name="description"]', {
      name: "description",
      content: description,
    });

    if (keywords) {
      upsertMeta('meta[name="keywords"]', {
        name: "keywords",
        content: keywords,
      });
    }

    upsertMeta('meta[name="robots"]', {
      name: "robots",
      content: "index, follow",
    });
    upsertMeta('meta[property="og:site_name"]', {
      property: "og:site_name",
      content: SITE_NAME,
    });
    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: pageTitle,
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });
    upsertMeta('meta[property="og:type"]', {
      property: "og:type",
      content: type,
    });
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: canonicalUrl,
    });
    upsertMeta('meta[property="og:image"]', {
      property: "og:image",
      content: imageUrl,
    });
    upsertMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: pageTitle,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: imageUrl,
    });
    upsertLink("canonical", canonicalUrl);
    addStructuredData(structuredData);

    return removeStructuredData;
  }, [description, image, keywords, location.pathname, structuredData, title, type]);

  return null;
};

export default SEO;
