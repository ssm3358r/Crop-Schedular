import { useEffect, useState } from 'react';
import { router } from 'expo-router';

import { colors } from '@/constants/colors';
import { HomeDashboard } from '@/components/home/HomeDashboard';
import type { FeatureItem, HomeIconName, NavItem, ProductItem } from '@/components/home/types';
import type { FrontendVideo } from '@/types/video';
import { fetchVideos } from '@/utils/videos';

const icons = {
  advisory: 'sprout',
  home: 'leaf',
  learning: 'video-outline',
  product: 'flask-outline',
  products: 'shopping-outline',
  profile: 'account-circle-outline',
  videos: 'video-outline',
} satisfies Record<string, HomeIconName>;

const features: FeatureItem[] = [
  {
    icon: icons.advisory,
    title: 'Crop Advisory',
    subtitle: 'Pest • Disease • Nutrition',
    description: 'Get stage-wise crop recommendations for Cotton and Chilli.',
    color: colors.mint,
    accent: colors.primary,
  },
  {
    icon: icons.learning,
    title: 'Learning Center',
    subtitle: 'Expert Farming Videos',
    description: 'Watch informative videos uploaded by FPS experts.',
    color: colors.peach,
    accent: '#D99900',
  },
  {
    icon: icons.product,
    title: 'Product Catalog',
    subtitle: 'FPS Products',
    description: 'Browse insecticides, fungicides and nutrition products.',
    color: colors.sky,
    accent: '#2D76B9',
  },
];

const advisories = [
  { title: 'Pink Bollworm Alert', crop: 'Cotton', tint: '#FDE7F0', pest: '#E25286' },
  { title: 'Whitefly Management', crop: 'Cotton', tint: colors.mint, pest: '#F8FAFC' },
  { title: 'Thrips Control', crop: 'Chilli', tint: '#FFF1E8', pest: '#F97316' },
];

const products: ProductItem[] = [
  {
    category: 'Insecticide',
    name: 'FPS Guard',
    description: 'Targeted protection for sucking pests.',
    color: colors.mint,
    icon: 'bug-outline',
  },
  {
    category: 'Nutrition',
    name: 'Grow Max',
    description: 'Balanced micronutrients for crop vigor.',
    color: colors.peach,
    icon: 'sprout',
  },
  {
    category: 'Fungicide',
    name: 'Shield Pro',
    description: 'Preventive care for common leaf disease.',
    color: colors.sky,
    icon: 'shield-check-outline',
  },
];

const navItems: NavItem[] = [
  { label: 'Home', icon: icons.home, active: true },
  { label: 'Advisory', icon: icons.advisory },
  { label: 'Videos', icon: icons.videos },
  { label: 'Products', icon: icons.products },
  { label: 'Profile', icon: icons.profile },
];

export default function HomeScreen() {
  const [videos, setVideos] = useState<FrontendVideo[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function loadVideos() {
      try {
        const nextVideos = await fetchVideos();
        if (isMounted) {
          setVideos(nextVideos);
        }
      } catch {
        if (isMounted) {
          setVideos([]);
        }
      }
    }

    loadVideos();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <HomeDashboard
      features={features}
      advisories={advisories}
      videos={videos.map((video) => ({
        id: video.id,
        title: video.title,
        description: video.description,
        category: video.category,
        duration: video.duration,
        color: video.color,
        views: video.views,
        thumbnailUrl: video.thumbnailUrl,
        videoUrl: video.videoUrl,
        language: video.language,
        relatedCrop: video.relatedCrop,
        uploadedAt: video.uploadedAt,
      }))}
      products={products}
      navItems={navItems}
    />
  );
}

