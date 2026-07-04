import { useNavigate } from 'react-router-dom'
import PageHeader from '@/components/ui/PageHeader.jsx'
import VideoForm from '@/components/videos/VideoForm.jsx'
import { Box } from '@mui/material'

function AddVideo() {
  const navigate = useNavigate()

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

      <VideoForm
        submitLabel="Upload"
        showProgress
        onCancel={() => navigate('/videos')}
      />
    </Box>
  )
}

export default AddVideo
