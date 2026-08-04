// Temporary demo data.
// Backend integration with Cloudinary will replace these local products.

import { fungicides } from "./fungicides";
import { nutrition } from "./nutrition";

export * from "./productTypes";



export const products = [
  ...fungicides,
  ...nutrition,
];

export const categories = [
  "All",
  "Fungicide",
  "Nutrition",
] as const;
