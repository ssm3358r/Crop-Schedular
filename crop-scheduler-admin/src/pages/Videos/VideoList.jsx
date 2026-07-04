import { useState } from 'react'
import { CloudUpload, Drafts, Publish, VideoLibrary, Visibility } from '@mui/icons-material'
import { Box, Button, Grid } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import StatCard from '@/components/ui/StatCard.jsx'
import DeleteVideoDialog from '@/components/videos/DeleteVideoDialog.jsx'
import EmptyVideos from '@/components/videos/EmptyVideos.jsx'
import VideoFilters from '@/components/videos/VideoFilters.jsx'
import VideoPreview from '@/components/videos/VideoPreview.jsx'
import VideoTable from '@/components/videos/VideoTable.jsx'
import { videoStats, videos } from '@/data/videosData.js'

const statIcons = {
  total: <VideoLibrary fontSize="large" />,
  published: <Publish fontSize="large" />,
  draft: <Drafts fontSize="large" />,
  views: <Visibility fontSize="large" />,
}

function VideoList() {
  const navigate = useNavigate()
  const [previewVideo, setPreviewVideo] = useState(null)
  const [deleteVideo, setDeleteVideo] = useState(null)
  const showEmpty = false

  const handleDeleteConfirm = () => {
    if (deleteVideo) {
      toast.info(`"${deleteVideo.title}" delete action is UI-only for now.`)
      setDeleteVideo(null)
    }
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Video Management"
        subtitle="Manage educational and company videos."
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Videos' },
        ]}
        actions={
          <Button
            variant="contained"
            startIcon={<CloudUpload />}
            onClick={() => navigate('/videos/add')}
            sx={{ alignSelf: { xs: 'stretch', sm: 'auto' } }}
          >
            Upload Video
          </Button>
        }
      />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {videoStats.map((stat) => (
          <Grid key={stat.id} size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              icon={statIcons[stat.id]}
              title={stat.title}
              value={stat.value}
              percentage={stat.percentage}
              trend={stat.trend}
            />
          </Grid>
        ))}
      </Grid>

      <VideoFilters />

      <SectionCard title="All Videos" subtitle={`${videos.length} videos in library`} noPadding>
        {showEmpty ? (
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <EmptyVideos />
          </Box>
        ) : (
          <VideoTable
            videos={videos}
            onView={setPreviewVideo}
            onEdit={(video) => navigate(`/videos/edit/${video.id}`)}
            onDelete={setDeleteVideo}
          />
        )}
      </SectionCard>

      <VideoPreview
        open={Boolean(previewVideo)}
        video={previewVideo}
        onClose={() => setPreviewVideo(null)}
      />

      <DeleteVideoDialog
        open={Boolean(deleteVideo)}
        video={deleteVideo}
        onClose={() => setDeleteVideo(null)}
        onConfirm={handleDeleteConfirm}
      />
    </Box>
  )
}

export default VideoList
