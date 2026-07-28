import {
  ArrowBack,
  CalendarMonth,
  Category,
  EditOutlined,
  Language,
  PlayCircleOutline,
  Visibility,
} from '@mui/icons-material'
import { Box, Button, Chip, Grid, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { fetchVideo, formatViews } from '@/api/videos.js'
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'
import VideoThumbnail from '@/components/videos/VideoThumbnail.jsx'

function DetailRow({ label, value }) {
  return (
    <Box sx={{ py: 1.5, borderBottom: '1px solid rgba(15, 23, 42, 0.06)' }}>
      <Typography variant="caption" color="text.secondary" fontWeight={600}>
        {label}
      </Typography>
      <Typography variant="body1" fontWeight={600} sx={{ mt: 0.25 }}>
        {value}
      </Typography>
    </Box>
  )
}

function VideoDetails() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [video, setVideo] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadVideo = async () => {
      try {
        setLoading(true)
        const data = await fetchVideo(id)
        setVideo(data)
      } catch (error) {
        toast.error('Video not found.')
      } finally {
        setLoading(false)
      }
    }

    loadVideo()
  }, [id])

  if (loading) {
    return <LoadingSkeleton variant="card" height={480} />
  }

  if (!video) {
    return (
      <Box sx={{ py: 4, textAlign: 'center', color: 'text.secondary' }}>
        Video not found.
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title={video.title}
        subtitle="Full video details and metadata."
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Videos', path: '/videos' },
          { label: video.title },
        ]}
        actions={
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
            <Button variant="outlined" color="inherit" startIcon={<ArrowBack />} onClick={() => navigate('/videos')}>
              Back
            </Button>
            <Button variant="contained" startIcon={<EditOutlined />} onClick={() => navigate(`/videos/edit/${video.id}`)}>
              Edit Video
            </Button>
          </Stack>
        }
      />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <SectionCard title="Preview">
            {video.videoUrl ? (
              <Box component="video" controls src={video.videoUrl} poster={video.thumbnailUrl || undefined} sx={{ width: '100%', borderRadius: 2, bgcolor: '#000' }} />
            ) : (
              <VideoThumbnail video={video} size="large" />
            )}
            <Typography variant="body1" color="text.secondary" sx={{ mt: 2.5, lineHeight: 1.8 }}>
              {video.description}
            </Typography>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <SectionCard title="Video Metadata">
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
              <StatusChip status={video.status} />
              <Chip icon={<Category sx={{ fontSize: '16px !important' }} />} label={video.category} size="small" />
              <Chip icon={<Language sx={{ fontSize: '16px !important' }} />} label={video.language} size="small" variant="outlined" />
            </Box>

            <DetailRow label="Views" value={formatViews(video.views)} />
            <DetailRow label="Duration" value={video.duration} />
            <DetailRow label="Related Crop" value={video.relatedCrop} />
            <DetailRow label="Product" value={video.product ?? '-'} />
            <DetailRow label="Upload Date" value={video.uploadDate} />
            <DetailRow label="Publish Date" value={video.publishDate ?? 'Not published'} />
            <DetailRow label="Cloudinary Public ID" value={video.videoPublicId} />

            <Stack direction="row" spacing={2} sx={{ mt: 2, color: 'text.secondary', flexWrap: 'wrap' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Visibility sx={{ fontSize: 18 }} />
                <Typography variant="caption" fontWeight={600}>
                  {formatViews(video.views)} views
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <PlayCircleOutline sx={{ fontSize: 18 }} />
                <Typography variant="caption" fontWeight={600}>
                  {video.duration}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CalendarMonth sx={{ fontSize: 18 }} />
                <Typography variant="caption" fontWeight={600}>
                  {video.uploadDate}
                </Typography>
              </Box>
            </Stack>
          </SectionCard>
        </Grid>
      </Grid>
    </Box>
  )
}

export default VideoDetails
