// Temporary demo data.
// Backend integration with Cloudinary will replace these local products.

import { Product } from "./productTypes";

export const nutrition: Product[] = [
  {
    id: 2,
    name: "Apollo",
    category: "Nutrition",
    activeIngredient: "Gibberellic Acid",
    description: "",
    dosage: "",
    applicationMethod: "",
    targetPest: [],
    safetyPrecautions: [],
    packSizes: ["1 L", "500 ml", "250 ml"],
    crops: ["Cotton", "Chilli"],
    image: require("../../../../assets/images/products/Apollo.png"),
    video: "",
    featured: true,
    rating: 4.9,
  },
];
