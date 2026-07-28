import { Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { createVideo } from '@/api/videos.js'
import VideoForm from '@/components/videos/VideoForm.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'

function AddVideo() {
  const navigate = useNavigate()

  const handleSubmit = async (formData) => {
    try {
      await createVideo(formData)
      toast.success('Video uploaded successfully.')
      navigate('/videos')
    } catch (error) {
      const message =
        error.response?.data?.video_file?.[0] ||
        error.response?.data?.detail ||
        'Unable to upload this video right now.'
      toast.error(message)
    }
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Upload Video"
        subtitle="Add a new educational or company video to the library."
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Videos', path: '/videos' },
          { label: 'Upload' },
        ]}
      />

      <VideoForm submitLabel="Upload" submitStatus={null} onSubmit={handleSubmit} onCancel={() => navigate('/videos')} />
    </Box>
  )
}

export default AddVideo
