import type { ImageSourcePropType } from "react-native";

export type ProductCategory = "Insecticide" | "Fungicide" | "Nutrition";

export type CropType = "Cotton" | "Chilli";

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  activeIngredient: string;
  description: string;
  dosage: string;
  applicationMethod: string;
  targetPest: string[];
  safetyPrecautions: string[];
  packSizes: string[];
  crops: CropType[];
  image: ImageSourcePropType;
  video?: string;
  featured?: boolean;
  isNew?: boolean;
  rating?: number;
}
