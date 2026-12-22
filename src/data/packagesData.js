import catalog from './packageCatalog.json';
import photos from './packagePhotos.json';
import { existingPackages } from './existingPackages';

const money = (amount) => `Rs. ${amount.toLocaleString('en-IN')}`;
const aliases = {
  'kedarnath-yatra': ['kedarnath-yatra'],
  'goa-beach-escape': ['goa-holiday'],
  'manali-solang-valley-escape': ['manali-adventure'],
  'kashmir-explorer': ['kashmir-srinagar-tour'],
  'do-dham-yatra': ['do-dham-yatra-kedarnath-badrinath'],
  'char-dham-yatra': ['char-dham-yatra'],
  'jibhi-tirthan-valley': ['tirthan-jibhi-weekend'],
  'udaipur-mount-abu-escape': ['udaipur-mount-abu-tour'],
};

const photoKey = (slug) => {
  if (/chopta.*auli|^auli/.test(slug)) return 'auli';
  if (/chopta/.test(slug)) return 'chopta';
  if (/udaipur/.test(slug)) return 'udaipur';
  if (/mcleodganj.*bir/.test(slug)) return 'bir';
  if (/mcleod|triund/.test(slug)) return 'triund';
  if (/jaisalmer/.test(slug)) return 'jaisalmer';
  if (/jibhi|tirthan/.test(slug)) return 'jibhi';
  if (/manali.*kasol/.test(slug)) return 'kasol';
  if (/manali/.test(slug)) return 'manali';
  if (/kashmir/.test(slug)) return 'kashmir';
  if (/kedarnath/.test(slug)) return 'kedarnath';
  if (/do-dham/.test(slug)) return 'badrinath';
  if (/char-dham/.test(slug)) return 'gangotri';
  if (/spiti-winter/.test(slug)) return 'winterSpiti';
  if (/spiti/.test(slug)) return 'spiti';
  if (/flowers/.test(slug)) return 'flowers';
  if (/goa/.test(slug)) return 'goa';
  if (/bhutan/.test(slug)) return 'bhutan';
  if (/vietnam/.test(slug)) return 'vietnam';
  if (/full-moon/.test(slug)) return 'islands';
  if (/thailand/.test(slug)) return 'thailand';
  if (/bali/.test(slug)) return 'bali';
  if (/dubai/.test(slug)) return 'dubai';
  if (/maldives/.test(slug)) return 'maldives';
  if (/jaipur/.test(slug)) return 'jaipur';
  if (/andaman/.test(slug)) return 'andaman';
};
const photoFor = (slug) => {
  const photo = photos[photoKey(slug)];
  return photo ? { image: photo.image, imageAlt: photo.alt, photoCredit: photo } : {};
};
const categoryFor = (slug) => {
  if (/yatra/.test(slug)) return 'Pilgrimage';
  if (/goa|bali|thailand/.test(slug)) return 'Beach';
  if (/udaipur|jaisalmer/.test(slug)) return 'Heritage';
  if (/chopta|triund|flowers/.test(slug)) return 'Trekking';
  if (/spiti|manali|jibhi/.test(slug)) return 'Adventure';
  return 'Nature & Culture';
};
const itineraryFor = (itinerary = []) => itinerary.map((day) => ({
  ...day,
  day: day.dayLabel || (typeof day.day === 'number' ? `Day ${day.day}` : day.day),
  details: day.description || day.details,
}));
const pricingFor = (groups = []) => groups.map((group) => ({
  title: group.label,
  note: group.note,
  options: Object.entries(group.rates || group)
    .filter(([key, value]) => ['quad', 'triple', 'dual', 'double'].includes(key) && typeof value === 'number')
    .map(([sharing, value]) => `${sharing === 'dual' || sharing === 'double' ? 'Double' : sharing[0].toUpperCase() + sharing.slice(1)} sharing: ${money(value)}`),
})).filter((group) => group.options.length);

const regularPackages = catalog.packages.map((item) => ({
  ...item,
  legacySlugs: aliases[item.slug] || [],
  isFestive: item.collections?.includes('christmas-new-year') || false,
  type: item.type === 'international' ? 'International' : 'Domestic',
  category: categoryFor(item.slug),
  duration: `${item.nights} Nights / ${item.days} Days`,
  durationNote: item.durationLabel,
  price: money(item.price),
  priceValue: item.price,
  description: item.shortDescription,
  overview: item.description,
  importantNotes: item.importantNotes || [],
  itinerary: itineraryFor(item.itinerary),
  priceOptions: pricingFor(item.pricingOptions),
  ...photoFor(item.slug),
}));

const festivePackages = catalog.festivePackages.map((item) => {
  const groups = catalog.festivePricing[item.slug] || [];
  const preferred = groups.filter((group) => group.edition === 'festive');
  const advertisedGroups = preferred.length ? preferred : groups;
  const prices = advertisedGroups.flatMap((group) => Object.values(group.rates).filter((value) => typeof value === 'number'));
  const price = prices.length ? Math.min(...prices) : null;
  const startingOrigin = advertisedGroups.find((group) => Object.values(group.rates).includes(price))?.origin;
  const isFestive = preferred.length > 0;
  return {
    ...item,
    id: `festive-${item.slug}`,
    collections: ['festive'],
    isFestive: true,
    badge: 'Festive Collection',
    type: 'Domestic',
    category: item.category,
    location: `${item.region}, India`,
    cardRoute: startingOrigin ? `From ${startingOrigin}` : item.region,
    price: price === null ? 'On request' : money(price),
    priceValue: price,
    priceNote: `${isFestive ? 'Festive edition' : 'Standard tariff; festive supplement may apply'}. ${catalog.festivePriceNote}`,
    description: item.summary,
    overview: item.summary,
    featured: false,
    itinerary: itineraryFor(item.itinerary),
    inclusions: [...item.inclusions, ...(isFestive ? item.festiveInclusions : [])],
    exclusions: [...new Set([...item.exclusions, ...(isFestive ? item.festiveExclusions : [])])],
    importantNotes: [...item.notes, item.transitNote, catalog.festiveDepartureNote].filter(Boolean),
    priceOptions: pricingFor(groups),
    ...photoFor(item.slug),
  };
});

const replaced = new Set(Object.values(aliases).flat());
const retainedPackages = existingPackages.filter((item) => !replaced.has(item.slug)).map((item) => ({
  ...item,
  priceValue: Number(item.price.replace(/[^\d]/g, '')),
  ...photoFor(item.slug),
}));

export const packagesData = [...regularPackages, ...festivePackages, ...retainedPackages];
