import axios from 'axios';

import type { ApiVideo, FrontendVideo } from '@/types/video';
import { apiBaseUrl } from '@/utils/api';

const publicApi = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
  withCredentials: true,
});

const cardColors = ['#E8F5E9', '#FFF3E0', '#E3F2FD', '#F3E5F5', '#E0F2FE', '#FCE7F0'];

function mapVideo(video: ApiVideo): FrontendVideo {
  return {
    id: video.id,
    title: video.title,
    description: video.description,
    category: video.category,
    language: video.language,
    views: video.views ?? 0,
    status: video.status,
    duration: video.duration,
    durationSeconds: video.duration_seconds ?? 0,
    relatedCrop: video.related_crop || 'General',
    product: video.product || null,
    thumbnailUrl: video.thumbnail_url || null,
    videoUrl: video.video_url,
    videoPublicId: video.video_public_id,
    uploadedAt: video.uploaded_at,
    publishedAt: video.published_at,
    color: cardColors[video.id % cardColors.length],
  };
}

export async function fetchVideos() {
  const response = await publicApi.get<ApiVideo[]>('/videos/');
  return response.data.filter((video) => video.status === 'Published').map(mapVideo);
}

export async function fetchVideoById(id: string | number) {
  const response = await publicApi.get<ApiVideo>(`/videos/${id}/`);
  return mapVideo(response.data);
}

export function formatViews(count: number) {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k views`;
  }

  return `${count} views`;
}

export function formatVideoDate(value: string | null) {
  if (!value) {
    return 'Recently uploaded';
  }

  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
