import { GALLERY_STOCK } from "@/data/stockImages";

export const GALLERY_PREVIEW_COUNT = 8;

export const GALLERY_VIEW_ALL_HREF = "/gallery";

const ALT_LABELS = [
  "Club venue",
  "Entertainment lounge",
  "Leisure activities",
  "Guest house",
  "Convention hall",
  "Dining",
  "Play zone",
  "Club event",
  "Member gathering",
  "Celebration",
  "Hospitality",
  "Social evening",
];

export const GALLERY_IMAGES = GALLERY_STOCK.map((image, index) => ({
  id: index + 1,
  image,
  alt: ALT_LABELS[index] ?? `Gallery ${index + 1}`,
}));
