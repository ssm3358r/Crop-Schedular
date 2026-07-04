import {
  ArrowBack,
  CalendarMonth,
  Category,
  ChatBubbleOutline,
  EditOutlined,
  FavoriteBorder,
  Language,
} from '@mui/icons-material'
import { Box, Button, Chip, Grid, Stack, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'
import PostImage from '@/components/posts/PostImage.jsx'
import PostPreview from '@/components/posts/PostPreview.jsx'
import { formatReach, getPostById } from '@/data/postsData.js'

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

function PostDetails() {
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
        title={post.title}
        subtitle="Full post details and farmer app preview."
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Posts', path: '/posts' },
          { label: 'Details' },
        ]}
        actions={
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<ArrowBack />}
              onClick={() => navigate('/posts')}
            >
              Back
            </Button>
            <Button
              variant="contained"
              startIcon={<EditOutlined />}
              onClick={() => navigate(`/posts/edit/${post.id}`)}
            >
              Edit Post
            </Button>
          </Stack>
        }
      />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <SectionCard title="Post Content">
            <PostImage post={post} size="large" />
            <Typography variant="body1" color="text.secondary" sx={{ mt: 2.5, lineHeight: 1.8 }}>
              {post.description}
            </Typography>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
              <StatusChip status={post.status} />
              <Chip icon={<Category sx={{ fontSize: '16px !important' }} />} label={post.category} size="small" />
              <Chip icon={<Language sx={{ fontSize: '16px !important' }} />} label={post.language} size="small" variant="outlined" />
            </Box>

            <Stack direction="row" spacing={3} sx={{ mt: 2.5, color: 'text.secondary' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <FavoriteBorder sx={{ fontSize: 18 }} />
                <Typography variant="body2" fontWeight={600}>
                  {post.likes} likes
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <ChatBubbleOutline sx={{ fontSize: 18 }} />
                <Typography variant="body2" fontWeight={600}>
                  {post.comments} comments
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CalendarMonth sx={{ fontSize: 18 }} />
                <Typography variant="body2" fontWeight={600}>
                  {post.createdDate}
                </Typography>
              </Box>
            </Stack>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            <SectionCard title="Metadata">
              <DetailRow label="Category" value={post.category} />
              <DetailRow label="Language" value={post.language} />
              <DetailRow label="Status" value={post.status} />
              <DetailRow label="Likes" value={post.likes} />
              <DetailRow label="Comments" value={post.comments} />
              <DetailRow label="Reach" value={formatReach(post.reach)} />
              <DetailRow label="Created Date" value={post.createdDate} />
              <DetailRow label="Author" value={post.author} />
            </SectionCard>

            <SectionCard title="Farmer App Preview">
              <PostPreview post={post} />
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  )
}

export default PostDetails
