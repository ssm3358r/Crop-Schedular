import { ChatBubbleOutline, FavoriteBorder } from '@mui/icons-material'
import { Box, Card, CardContent, Typography } from '@mui/material'
import StatusChip from '@/components/ui/StatusChip.jsx'
import PostImage from '@/components/posts/PostImage.jsx'

function PostCard({ post, onClick }) {
  return (
    <Card
      onClick={onClick}
      sx={{
        height: '100%',
        cursor: onClick ? 'pointer' : 'default',
        transition: (theme) =>
          theme.transitions.create(['box-shadow', 'transform'], {
            duration: theme.transitions.duration.short,
          }),
        '&:hover': {
          transform: { xs: 'none', sm: 'translateY(-4px)' },
          boxShadow: { xs: '0 10px 30px rgba(15, 23, 42, 0.08)', sm: '0 16px 36px rgba(15, 23, 42, 0.12)' },
        },
      }}
    >
      <PostImage post={post} size="large" />
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography fontWeight={700} sx={{ mb: 0.75, fontSize: { xs: '0.95rem', sm: '1rem' } }}>
          {post.title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {post.description}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', gap: 1.5, color: 'text.secondary' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <FavoriteBorder sx={{ fontSize: 16 }} />
              <Typography variant="caption" fontWeight={600}>
                {post.likes}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <ChatBubbleOutline sx={{ fontSize: 16 }} />
              <Typography variant="caption" fontWeight={600}>
                {post.comments}
              </Typography>
            </Box>
          </Box>
          <StatusChip status={post.status} />
        </Box>
      </CardContent>
    </Card>
  )
}

export default PostCard
