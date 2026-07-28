import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export type HomeIconName = keyof typeof MaterialCommunityIcons.glyphMap;

export type FeatureItem = {
  icon: HomeIconName;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  accent: string;
};

export type AdvisoryItem = {
  title: string;
  crop: string;
  tint: string;
  pest: string;
};

export type VideoItem = {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: string;
  color: string;
  views: number;
  thumbnailUrl: string | null;
  videoUrl: string;
  language: string;
  relatedCrop: string;
  uploadedAt: string;
};

export type ProductItem = {
  category: string;
  name: string;
  description: string;
  color: string;
  icon: HomeIconName;
  activeIngredient?: string;
  image?: any;
};

export type NavItem = {
  label: string;
  icon: HomeIconName;
  active?: boolean;
};
