// Temporary demo data.
// Backend integration with Cloudinary will replace these local products.

import { Product } from "./productTypes";

export const fungicides: Product[] = [
  {
    id: 1,
    name: "Armet",
    category: "Fungicide",
    activeIngredient: "Tebuconazole 6.7% + Captan 26.9% SC",
    description: "",
    dosage: "",
    applicationMethod: "",
    targetPest: [],
    safetyPrecautions: [],
    packSizes: ["1 L", "500 ml", "250 ml"],
    crops: ["Cotton", "Chilli"],
    image: require("../../../../assets/images/Products/Armet.png"),
    video: "",
    featured: true,
    rating: 4.8,
  },
];
