import { Box } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import PageHeader from '@/components/ui/PageHeader.jsx'
import PostForm from '@/components/posts/PostForm.jsx'
import { getPostById } from '@/data/postsData.js'

function EditPost() {
  const navigate = useNavigate()
  const { id } = useParams()
  const post = getPostById(id)

  if (!post) {
    return (
      <Box sx={{ py: 4, textAlign: 'center', color: 'text.secondary' }}>
        Post not found.
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Edit Post"
        subtitle={`Editing "${post.title}"`}
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Posts', path: '/posts' },
          { label: 'Edit' },
        ]}
      />

      <PostForm
        initialData={{
          title: post.title,
          description: post.description,
          category: post.category,
          language: post.language,
          status: post.status,
          likes: post.likes,
          comments: post.comments,
          imageColor: post.imageColor,
          createdDate: post.createdDate,
        }}
        submitLabel="Save Changes"
        onCancel={() => navigate('/posts')}
      />
    </Box>
  )
}

export default EditPost
