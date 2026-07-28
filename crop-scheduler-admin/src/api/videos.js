import apiClient from '@/api/axios.js'

const thumbnailPalette = ['#E8F5E9', '#E3F2FD', '#E0F7FA', '#F1F8E9', '#EDE7F6', '#FFF3E0', '#E8EAF6', '#FBE9E7', '#E0F2F1', '#F3E5F5']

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
export const cropOptions = ['Cotton', 'Rice', 'Wheat', 'Vegetables', 'Multi-crop', 'General']
export const sortOptions = ['Newest First', 'Oldest First', 'Most Views', 'Title A-Z']

function formatDate(value) {
  if (!value) {
    return null
  }

  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatViews(count) {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}K`
  }
  return String(count)
}

function buildFormData(values) {
  const formData = new FormData()
  formData.append('title', values.title)
  formData.append('description', values.description)
  formData.append('category', values.category)
  formData.append('language', values.language)
  formData.append('related_crop', values.relatedCrop || '')
  formData.append('product', values.product || '')
  formData.append('status', values.status)

  if (values.videoFile) {
    formData.append('video_file', values.videoFile)
  }

  if (values.thumbnailFile) {
    formData.append('thumbnail_file', values.thumbnailFile)
  }

  return formData
}

export function mapVideo(video) {
  return {
    id: video.id,
    title: video.title,
    description: video.description,
    category: video.category,
    language: video.language,
    views: video.views ?? 0,
    status: video.status,
    uploadDate: formatDate(video.uploaded_at),
    publishDate: formatDate(video.published_at),
    duration: video.duration,
    durationSeconds: video.duration_seconds ?? 0,
    relatedCrop: video.related_crop || 'General',
    product: video.product || null,
    thumbnailColor: thumbnailPalette[video.id % thumbnailPalette.length],
    thumbnailUrl: video.thumbnail_url || null,
    thumbnailPublicId: video.thumbnail_public_id || null,
    videoUrl: video.video_url,
    videoPublicId: video.video_public_id,
    uploadedAt: video.uploaded_at,
    publishedAt: video.published_at,
  }
}

export async function fetchVideos() {
  const { data } = await apiClient.get('/videos/')
  return data.map(mapVideo)
}

export async function fetchVideo(id) {
  const { data } = await apiClient.get(`/videos/${id}/`)
  return mapVideo(data)
}

export async function createVideo(values) {
  const { data } = await apiClient.post('/videos/', buildFormData(values), {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return mapVideo(data)
}

export async function updateVideo(id, values) {
  const { data } = await apiClient.patch(`/videos/${id}/`, buildFormData(values), {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return mapVideo(data)
}

export async function removeVideo(id) {
  await apiClient.delete(`/videos/${id}/`)
}

export function buildVideoStats(videos) {
  const published = videos.filter((video) => video.status === 'Published').length
  const draft = videos.filter((video) => video.status === 'Draft').length
  const totalViews = videos.reduce((sum, video) => sum + (video.views || 0), 0)

  return [
    { id: 'total', title: 'Total Videos', value: String(videos.length) },
    { id: 'published', title: 'Published', value: String(published) },
    { id: 'draft', title: 'Draft', value: String(draft) },
    { id: 'views', title: 'Total Views', value: formatViews(totalViews) },
  ]
}
