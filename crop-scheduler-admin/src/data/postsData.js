export const postCategories = [
  'New Product Launches',
  'Farming Tips',
  'Seasonal Advisory',
  'Government Scheme Updates',
  'Company News',
  'Success Stories',
  'Event Announcements',
  'Educational Information',
]

export const postLanguages = ['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu']

export const postStatuses = ['Published', 'Draft', 'Scheduled']

export const postStats = [
  { id: 'total', title: 'Total Posts', value: '112', percentage: '+8.4%', trend: 'up' },
  { id: 'published', title: 'Published', value: '86', percentage: '+4.2%', trend: 'up' },
  { id: 'draft', title: 'Draft', value: '18', percentage: '-2.1%', trend: 'down' },
  { id: 'reach', title: 'Total Reach', value: '24.6K', percentage: '+15.3%', trend: 'up' },
]

export const posts = [
  {
    id: 1,
    title: '🌱 Cotton Sowing Tips for Monsoon',
    description:
      'Essential guidelines for cotton sowing during monsoon — seed selection, spacing, moisture management, and early pest prevention for a healthy crop stand.',
    category: 'Seasonal Advisory',
    language: 'Hindi',
    status: 'Published',
    likes: 342,
    comments: 58,
    reach: 4820,
    createdDate: 'Jul 3, 2026',
    author: 'Agronomy Team',
    imageColor: '#E8F5E9',
  },
  {
    id: 2,
    title: '💊 New FPS Bio Fertilizer Available',
    description:
      'Introducing FPS Bio Fertilizer — a natural solution for stronger roots and improved nutrient uptake. Now available across all FPS dealer networks.',
    category: 'New Product Launches',
    language: 'Marathi',
    status: 'Published',
    likes: 289,
    comments: 41,
    reach: 3950,
    createdDate: 'Jul 2, 2026',
    author: 'Product Marketing',
    imageColor: '#E3F2FD',
  },
  {
    id: 3,
    title: '🚜 Smart Irrigation Methods',
    description:
      'Learn how drip and sprinkler systems can reduce water usage by up to 40% while maintaining optimal soil moisture for your crops.',
    category: 'Farming Tips',
    language: 'English',
    status: 'Published',
    likes: 412,
    comments: 67,
    reach: 5210,
    createdDate: 'Jul 1, 2026',
    author: 'Technical Team',
    imageColor: '#E0F7FA',
  },
  {
    id: 4,
    title: '🌾 Improve Soil Health Naturally',
    description:
      'Discover composting, green manure, and crop rotation techniques to restore soil fertility without heavy chemical dependency.',
    category: 'Educational Information',
    language: 'Hindi',
    status: 'Published',
    likes: 198,
    comments: 32,
    reach: 2840,
    createdDate: 'Jun 30, 2026',
    author: 'Soil Science Desk',
    imageColor: '#F1F8E9',
  },
  {
    id: 5,
    title: '🎉 Farmer Training Program',
    description:
      'Join our free 3-day farmer training program on modern cultivation practices. Registration open until July 15, 2026.',
    category: 'Event Announcements',
    language: 'Marathi',
    status: 'Scheduled',
    likes: 156,
    comments: 24,
    reach: 1920,
    createdDate: 'Jun 28, 2026',
    author: 'Events Team',
    imageColor: '#FFF3E0',
  },
  {
    id: 6,
    title: '📢 Government Subsidy Update',
    description:
      'PM-KISAN installment schedule updated for Q3 2026. Check eligibility criteria and required documents for subsidy applications.',
    category: 'Government Scheme Updates',
    language: 'Hindi',
    status: 'Published',
    likes: 520,
    comments: 89,
    reach: 6780,
    createdDate: 'Jun 26, 2026',
    author: 'Policy Desk',
    imageColor: '#E8EAF6',
  },
  {
    id: 7,
    title: '🌿 Organic Farming Practices',
    description:
      'A beginner-friendly overview of organic certification, natural pest control, and market opportunities for organic produce.',
    category: 'Farming Tips',
    language: 'Tamil',
    status: 'Published',
    likes: 234,
    comments: 38,
    reach: 3150,
    createdDate: 'Jun 24, 2026',
    author: 'Organic Initiative',
    imageColor: '#E0F2F1',
  },
  {
    id: 8,
    title: '🏆 Farmer Success Story',
    description:
      'Meet Ravi Patil from Nashik — how he doubled his tomato yield using FPS seeds and integrated pest management over two seasons.',
    category: 'Success Stories',
    language: 'Marathi',
    status: 'Published',
    likes: 445,
    comments: 72,
    reach: 4320,
    createdDate: 'Jun 22, 2026',
    author: 'Editorial Team',
    imageColor: '#F3E5F5',
  },
  {
    id: 9,
    title: '🎯 Pest Prevention Awareness',
    description:
      'Early signs of bollworm and aphid infestation — identification, monitoring traps, and recommended FPS crop protection products.',
    category: 'Educational Information',
    language: 'Telugu',
    status: 'Draft',
    likes: 0,
    comments: 0,
    reach: 0,
    createdDate: 'Jun 20, 2026',
    author: 'Crop Protection',
    imageColor: '#FBE9E7',
  },
  {
    id: 10,
    title: '💧 Water Saving Techniques',
    description:
      'Mulching, rainwater harvesting, and schedule-based irrigation tips to conserve water during peak summer months.',
    category: 'Farming Tips',
    language: 'English',
    status: 'Draft',
    likes: 0,
    comments: 0,
    reach: 0,
    createdDate: 'Jun 18, 2026',
    author: 'Sustainability Team',
    imageColor: '#E1F5FE',
  },
]

export function formatReach(count) {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}K`
  }
  return String(count)
}

export function getPostById(id) {
  return posts.find((post) => post.id === Number(id))
}
