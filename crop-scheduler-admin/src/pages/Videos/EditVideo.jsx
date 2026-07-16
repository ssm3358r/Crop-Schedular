import { Box } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { fetchVideo, updateVideo } from '@/api/videos.js'
import VideoForm from '@/components/videos/VideoForm.jsx'
import LoadingSkeleton from '@/components/ui/LoadingSkeleton.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'

function EditVideo() {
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

  const handleSubmit = async (formData) => {
    try {
      await updateVideo(id, formData)
      toast.success('Video updated successfully.')
      navigate('/videos')
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Unable to update this video right now.')
    }
  }

  if (loading) {
    return <LoadingSkeleton variant="card" height={420} />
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
        title="Edit Video"
        subtitle={`Editing "${video.title}"`}
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Videos', path: '/videos' },
          { label: 'Edit' },
        ]}
      />

      <VideoForm
        initialData={{
          id: video.id,
          title: video.title,
          description: video.description,
          category: video.category,
          language: video.language,
          relatedCrop: video.relatedCrop,
          product: video.product ?? '',
          status: video.status,
          thumbnailUrl: video.thumbnailUrl,
          videoUrl: video.videoUrl,
        }}
        submitLabel="Save Changes"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/videos')}
      />
    </Box>
  )
}

export default EditVideo
