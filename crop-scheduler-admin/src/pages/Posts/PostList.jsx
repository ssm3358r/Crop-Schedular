import { useState } from 'react'
import { Article, Drafts, PostAdd, Publish, TrendingUp } from '@mui/icons-material'
import { Box, Button, Grid } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import StatCard from '@/components/ui/StatCard.jsx'
import DeletePostDialog from '@/components/posts/DeletePostDialog.jsx'
import EmptyPosts from '@/components/posts/EmptyPosts.jsx'
import PostDetailsDialog from '@/components/posts/PostDetailsDialog.jsx'
import PostFilters from '@/components/posts/PostFilters.jsx'
import PostTable from '@/components/posts/PostTable.jsx'
import { postStats, posts } from '@/data/postsData.js'

const statIcons = {
  total: <Article fontSize="large" />,
  published: <Publish fontSize="large" />,
  draft: <Drafts fontSize="large" />,
  reach: <TrendingUp fontSize="large" />,
}

function PostList() {
  const navigate = useNavigate()
  const [previewPost, setPreviewPost] = useState(null)
  const [deletePost, setDeletePost] = useState(null)
  const showEmpty = false

  const handleDeleteConfirm = () => {
    if (deletePost) {
      toast.info(`"${deletePost.title}" delete action is UI-only for now.`)
      setDeletePost(null)
    }
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Company Posts"
        subtitle="Create and manage farmer awareness posts."
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Posts' },
        ]}
        actions={
          <Button
            variant="contained"
            startIcon={<PostAdd />}
            onClick={() => navigate('/posts/add')}
            sx={{ alignSelf: { xs: 'stretch', sm: 'auto' } }}
          >
            Create Post
          </Button>
        }
      />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {postStats.map((stat) => (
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

      <PostFilters />

      <SectionCard title="All Posts" subtitle={`${posts.length} posts in library`} noPadding>
        {showEmpty ? (
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <EmptyPosts />
          </Box>
        ) : (
          <PostTable
            posts={posts}
            onView={setPreviewPost}
            onEdit={(post) => navigate(`/posts/edit/${post.id}`)}
            onDelete={setDeletePost}
          />
        )}
      </SectionCard>

      <PostDetailsDialog
        open={Boolean(previewPost)}
        post={previewPost}
        onClose={() => setPreviewPost(null)}
      />

      <DeletePostDialog
        open={Boolean(deletePost)}
        post={deletePost}
        onClose={() => setDeletePost(null)}
        onConfirm={handleDeleteConfirm}
      />
    </Box>
  )
}

export default PostList
