export const videoCategories = [
  'Crop Management',
  'Fertilizers',
  'Irrigation',
  'Organic Farming',
  'Technology',
  'Pest Management',
  'Government Schemes',
  'Harvesting',
  'Product Demo',
  'Soil Health',
]

export const videoLanguages = ['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu']

export const videoStatuses = ['Published', 'Draft', 'Archived']

export const videoStats = [
  { id: 'total', title: 'Total Videos', value: '34', percentage: '+5.4%', trend: 'up' },
  { id: 'published', title: 'Published', value: '24', percentage: '+3.2%', trend: 'up' },
  { id: 'draft', title: 'Draft', value: '7', percentage: '-1.1%', trend: 'down' },
  { id: 'views', title: 'Total Views', value: '48.2K', percentage: '+18.6%', trend: 'up' },
]

export const videos = [
  {
    id: 1,
    title: 'Cotton Crop Management',
    description:
      'A comprehensive guide covering cotton sowing, irrigation scheduling, pest monitoring, and harvest planning for maximum yield.',
    category: 'Crop Management',
    language: 'Hindi',
    views: 4820,
    status: 'Published',
    uploadDate: 'Jun 28, 2026',
    publishDate: 'Jun 29, 2026',
    duration: '14:32',
    relatedCrop: 'Cotton',
    product: 'FPS Cotton Booster',
    thumbnailColor: '#E8F5E9',
  },
  {
    id: 2,
    title: 'How to Use FPS Bio Fertilizer',
    description:
      'Step-by-step demonstration on applying FPS bio fertilizer for healthier root development and improved nutrient absorption.',
    category: 'Fertilizers',
    language: 'Marathi',
    views: 3150,
    status: 'Published',
    uploadDate: 'Jun 25, 2026',
    publishDate: 'Jun 26, 2026',
    duration: '09:18',
    relatedCrop: 'Multi-crop',
    product: 'FPS Bio Fertilizer',
    thumbnailColor: '#E3F2FD',
  },
  {
    id: 3,
    title: 'Drip Irrigation Guide',
    description:
      'Learn how to set up and maintain drip irrigation systems for water-efficient farming across seasonal crops.',
    category: 'Irrigation',
    language: 'English',
    views: 6240,
    status: 'Published',
    uploadDate: 'Jun 22, 2026',
    publishDate: 'Jun 23, 2026',
    duration: '18:45',
    relatedCrop: 'Vegetables',
    product: null,
    thumbnailColor: '#E0F7FA',
  },
  {
    id: 4,
    title: 'Organic Farming Basics',
    description:
      'Introduction to organic farming principles, composting techniques, and natural pest control for sustainable agriculture.',
    category: 'Organic Farming',
    language: 'Hindi',
    views: 2890,
    status: 'Published',
    uploadDate: 'Jun 18, 2026',
    publishDate: 'Jun 19, 2026',
    duration: '22:10',
    relatedCrop: 'General',
    product: null,
    thumbnailColor: '#F1F8E9',
  },
  {
    id: 5,
    title: 'Smart Farming Technologies',
    description:
      'Explore IoT sensors, weather stations, and mobile apps that help farmers make data-driven decisions.',
    category: 'Technology',
    language: 'English',
    views: 4120,
    status: 'Draft',
    uploadDate: 'Jun 15, 2026',
    publishDate: null,
    duration: '16:55',
    relatedCrop: 'General',
    product: 'FPS Smart Kit',
    thumbnailColor: '#EDE7F6',
  },
  {
    id: 6,
    title: 'Integrated Pest Management',
    description:
      'Effective IPM strategies combining biological, cultural, and chemical controls to minimize crop damage.',
    category: 'Pest Management',
    language: 'Tamil',
    views: 1980,
    status: 'Published',
    uploadDate: 'Jun 12, 2026',
    publishDate: 'Jun 13, 2026',
    duration: '12:40',
    relatedCrop: 'Rice',
    product: 'FPS Neem Shield',
    thumbnailColor: '#FFF3E0',
  },
  {
    id: 7,
    title: 'Government Schemes for Farmers',
    description:
      'Overview of PM-KISAN, crop insurance, and state subsidy programs available to Indian farmers in 2026.',
    category: 'Government Schemes',
    language: 'Hindi',
    views: 7560,
    status: 'Published',
    uploadDate: 'Jun 08, 2026',
    publishDate: 'Jun 09, 2026',
    duration: '11:22',
    relatedCrop: 'General',
    product: null,
    thumbnailColor: '#E8EAF6',
  },
  {
    id: 8,
    title: 'Harvesting Best Practices',
    description:
      'Timing, tools, and post-harvest handling techniques to reduce losses and maintain crop quality.',
    category: 'Harvesting',
    language: 'Marathi',
    views: 2340,
    status: 'Archived',
    uploadDate: 'May 30, 2026',
    publishDate: 'May 31, 2026',
    duration: '10:08',
    relatedCrop: 'Wheat',
    product: null,
    thumbnailColor: '#FBE9E7',
  },
  {
    id: 9,
    title: 'Company Product Demo',
    description:
      'Official FPS product lineup demonstration showcasing seeds, fertilizers, and crop protection solutions.',
    category: 'Product Demo',
    language: 'English',
    views: 5210,
    status: 'Published',
    uploadDate: 'May 25, 2026',
    publishDate: 'May 26, 2026',
    duration: '08:35',
    relatedCrop: 'Multi-crop',
    product: 'FPS Product Range',
    thumbnailColor: '#E0F2F1',
  },
  {
    id: 10,
    title: 'Soil Health Improvement',
    description:
      'Methods to test, restore, and maintain soil fertility using organic amendments and crop rotation.',
    category: 'Soil Health',
    language: 'Telugu',
    views: 1670,
    status: 'Draft',
    uploadDate: 'May 20, 2026',
    publishDate: null,
    duration: '15:50',
    relatedCrop: 'General',
    product: 'FPS Soil Enricher',
    thumbnailColor: '#F3E5F5',
  },
]

export function formatViews(count) {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}K`
  }
  return String(count)
}

export function getVideoById(id) {
  return videos.find((video) => video.id === Number(id))
}
