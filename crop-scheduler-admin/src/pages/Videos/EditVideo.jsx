import { Box } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import PageHeader from '@/components/ui/PageHeader.jsx'
import VideoForm from '@/components/videos/VideoForm.jsx'
import { getVideoById } from '@/data/videosData.js'

function EditVideo() {
  const navigate = useNavigate()
  const { id } = useParams()
  const video = getVideoById(id)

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
          title: video.title,
          description: video.description,
          category: video.category,
          language: video.language,
          relatedCrop: video.relatedCrop,
          product: video.product ?? '',
          status: video.status === 'Archived' ? 'Draft' : video.status,
        }}
        submitLabel="Save Changes"
        onCancel={() => navigate('/videos')}
      />
    </Box>
  )
}

export default EditVideo
