const photoFiles = [
  ["WhatsApp Image 2026-12-25 at 10.13.05 PM.jpeg", 1280, 853],
  ["WhatsApp Image 2026-12-25 at 10.13.07 PM.jpeg", 1280, 853],
  ["WhatsApp Image 2026-12-25 at 10.13.08 PM.jpeg", 3072, 4096],
  ["WhatsApp Image 2026-12-25 at 10.13.09 PM (1).jpeg", 3984, 2656],
  ["WhatsApp Image 2026-12-25 at 10.15.40 PM.jpeg", 960, 1280],
  ["WhatsApp Image 2026-12-25 at 10.29.26 PM.jpeg", 1071, 1428],
  ["WhatsApp Image 2026-12-25 at 10.29.27 PM.jpeg", 1071, 1428],
  ["WhatsApp Image 2026-12-25 at 10.29.29 PM.jpeg", 3280, 1476],
  ["WhatsApp Image 2026-12-25 at 10.32.45 PM.jpeg", 1071, 1428],
  ["WhatsApp Image 2026-12-25 at 10.32.46 PM (1).jpeg", 1071, 1428],
  ["WhatsApp Image 2026-12-25 at 10.32.46 PM.jpeg", 1071, 1428],
  ["WhatsApp Image 2026-12-25 at 10.32.47 PM (2).jpeg", 1071, 1428],
  ["WhatsApp Image 2026-12-25 at 10.32.48 PM (1).jpeg", 3280, 1476],
];

export const clientPhotos = photoFiles.map(([filename, width, height], index) => ({
  id: `traveller-${index + 1}`,
  title: `Travel memory ${String(index + 1).padStart(2, "0")}`,
  category: "Our Travellers",
  location: "Safar Junction",
  image: `/clintsimages/${encodeURIComponent(filename)}`,
  width,
  height,
}));
