export type ApiVideo = {
  id: number;
  title: string;
  description: string;
  category: string;
  language: string;
  views: number;
  status: string;
  duration: string;
  duration_seconds: number;
  related_crop: string;
  product: string;
  thumbnail_url: string | null;
  video_url: string;
  video_public_id: string;
  uploaded_at: string;
  published_at: string | null;
}

export type FrontendVideo = {
  id: number;
  title: string;
  description: string;
  category: string;
  language: string;
  views: number;
  status: string;
  duration: string;
  durationSeconds: number;
  relatedCrop: string;
  product: string | null;
  thumbnailUrl: string | null;
  videoUrl: string;
  videoPublicId: string;
  uploadedAt: string;
  publishedAt: string | null;
  color: string;
}
