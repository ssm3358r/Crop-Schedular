import { Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import PageHeader from '@/components/ui/PageHeader.jsx'
import PostForm from '@/components/posts/PostForm.jsx'

function AddPost() {
  const navigate = useNavigate()

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Create Post"
        subtitle="Share farming tips, updates, and company news with farmers."
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Posts', path: '/posts' },
          { label: 'Create' },
        ]}
      />

      <PostForm submitLabel="Publish" onCancel={() => navigate('/posts')} />
    </Box>
  )
}

export default AddPost
