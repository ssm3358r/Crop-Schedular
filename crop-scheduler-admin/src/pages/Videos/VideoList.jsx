import { useEffect, useMemo, useState } from 'react'
import { CloudUpload, Drafts, Publish, VideoLibrary, Visibility } from '@mui/icons-material'
import { Box, Button, Grid } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { buildVideoStats, fetchVideos, removeVideo } from '@/api/videos.js'
import DeleteVideoDialog from '@/components/videos/DeleteVideoDialog.jsx'
import VideoFilters from '@/components/videos/VideoFilters.jsx'
import VideoPreview from '@/components/videos/VideoPreview.jsx'
import VideoTable from '@/components/videos/VideoTable.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import StatCard from '@/components/ui/StatCard.jsx'

const defaultFilters = {
  search: '',
  category: '',
  status: '',
  language: '',
  sort: 'Newest First',
}

const statIcons = {
  total: <VideoLibrary fontSize="large" />,
  published: <Publish fontSize="large" />,
  draft: <Drafts fontSize="large" />,
  views: <Visibility fontSize="large" />,
}

function VideoList() {
  const navigate = useNavigate()
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [previewVideo, setPreviewVideo] = useState(null)
  const [deleteVideo, setDeleteVideo] = useState(null)
  const [filters, setFilters] = useState(defaultFilters)

  useEffect(() => {
    const loadVideos = async () => {
      try {
        setLoading(true)
        const data = await fetchVideos()
        setVideos(data)
      } catch (error) {
        toast.error('Unable to load videos right now.')
      } finally {
        setLoading(false)
      }
    }

    loadVideos()
  }, [])

  const filteredVideos = useMemo(() => {
    const searchTerm = filters.search.trim().toLowerCase()
    let nextVideos = [...videos]

    if (searchTerm) {
      nextVideos = nextVideos.filter((video) =>
        [video.title, video.description, video.category, video.relatedCrop]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(searchTerm))
      )
    }

    if (filters.category) {
      nextVideos = nextVideos.filter((video) => video.category === filters.category)
    }

    if (filters.status) {
      nextVideos = nextVideos.filter((video) => video.status === filters.status)
    }

    if (filters.language) {
      nextVideos = nextVideos.filter((video) => video.language === filters.language)
    }

    if (filters.sort === 'Oldest First') {
      nextVideos.sort((a, b) => new Date(a.uploadedAt) - new Date(b.uploadedAt))
    } else if (filters.sort === 'Most Views') {
      nextVideos.sort((a, b) => b.views - a.views)
    } else if (filters.sort === 'Title A-Z') {
      nextVideos.sort((a, b) => a.title.localeCompare(b.title))
    } else {
      nextVideos.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))
    }

    return nextVideos
  }, [filters, videos])

  const stats = useMemo(() => buildVideoStats(videos), [videos])

  const handleDeleteConfirm = async () => {
    if (!deleteVideo || deleting) {
      return
    }

    try {
      setDeleting(true)
      await removeVideo(deleteVideo.id)
      setVideos((currentVideos) => currentVideos.filter((video) => video.id !== deleteVideo.id))
      setPreviewVideo((currentPreview) => (currentPreview?.id === deleteVideo.id ? null : currentPreview))
      toast.success(`"${deleteVideo.title}" deleted successfully.`)
      setDeleteVideo(null)
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to delete this video right now.')
    } finally {
      setDeleting(false)
    }
  }

  const handleFilterChange = (field, value) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [field]: value,
    }))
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
        {stats.map((stat) => (
          <Grid key={stat.id} size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard icon={statIcons[stat.id]} title={stat.title} value={stat.value} />
          </Grid>
        ))}
      </Grid>

      <VideoFilters filters={filters} onFiltersChange={handleFilterChange} onReset={() => setFilters(defaultFilters)} />

      <SectionCard title="All Videos" subtitle={`${videos.length} videos in library`} noPadding>
        <VideoTable
          videos={filteredVideos}
          loading={loading}
          onView={setPreviewVideo}
          onEdit={(video) => navigate(`/videos/edit/${video.id}`)}
          onDelete={setDeleteVideo}
        />
      </SectionCard>

      <VideoPreview open={Boolean(previewVideo)} video={previewVideo} onClose={() => setPreviewVideo(null)} />

      <DeleteVideoDialog
        open={Boolean(deleteVideo)}
        video={deleteVideo}
        loading={deleting}
        onClose={() => (deleting ? null : setDeleteVideo(null))}
        onConfirm={handleDeleteConfirm}
      />
    </Box>
  )
}

export default VideoList
