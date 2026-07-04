import { ChatBubbleOutline, FavoriteBorder, Smartphone, TabletMac } from '@mui/icons-material'
import { Avatar, Box, Chip, Divider, Stack, Typography } from '@mui/material'
import StatusChip from '@/components/ui/StatusChip.jsx'

function FarmerAppMockup({ post, variant = 'mobile' }) {
  const isMobile = variant === 'mobile'
  const frameWidth = isMobile ? '100%' : '100%'
  const maxWidth = isMobile ? 280 : '100%'

  return (
    <Box
      sx={{
        width: frameWidth,
        maxWidth,
        mx: 'auto',
        borderRadius: isMobile ? 4 : 3,
        border: '1px solid rgba(15, 23, 42, 0.12)',
        bgcolor: '#FAFBFC',
        overflow: 'hidden',
        boxShadow: '0 12px 32px rgba(15, 23, 42, 0.1)',
      }}
    >
      {isMobile ? (
        <Box sx={{ py: 0.75, display: 'flex', justifyContent: 'center' }}>
          <Box sx={{ width: 40, height: 4, borderRadius: 999, bgcolor: 'rgba(15, 23, 42, 0.15)' }} />
        </Box>
      ) : null}

      <Box sx={{ px: isMobile ? 1.5 : 2, py: 1.5, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
        <Typography variant="caption" fontWeight={700}>
          FPS Farmer App
        </Typography>
        <Typography variant="body2" fontWeight={600} sx={{ mt: 0.25 }}>
          {isMobile ? 'Feed' : 'Community Feed — Desktop'}
        </Typography>
      </Box>

      <Box sx={{ p: isMobile ? 1.5 : 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: 14 }}>F</Avatar>
          <Box>
            <Typography variant="caption" fontWeight={700}>
              FPS Company
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block">
              {post?.createdDate ?? 'Just now'}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            height: isMobile ? 120 : 160,
            borderRadius: 2,
            bgcolor: post?.imageColor ?? 'rgba(46, 125, 50, 0.1)',
            mb: 1.5,
          }}
        />

        <Typography fontWeight={700} sx={{ fontSize: isMobile ? '0.85rem' : '1rem', mb: 0.75 }}>
          {post?.title || 'Your post title will appear here'}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            fontSize: isMobile ? '0.75rem' : '0.875rem',
            display: '-webkit-box',
            WebkitLineClamp: isMobile ? 3 : 4,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.6,
          }}
        >
          {post?.description || 'Your post description will appear here for farmers to read.'}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1.5 }}>
          {post?.category ? <Chip label={post.category} size="small" sx={{ fontWeight: 600, fontSize: '0.7rem' }} /> : null}
          {post?.language ? (
            <Chip label={post.language} size="small" variant="outlined" sx={{ fontWeight: 600, fontSize: '0.7rem' }} />
          ) : null}
          {post?.status ? <StatusChip status={post.status} /> : null}
        </Box>

        <Divider sx={{ my: 1.5 }} />

        <Stack direction="row" spacing={2} color="text.secondary">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <FavoriteBorder sx={{ fontSize: 16 }} />
            <Typography variant="caption" fontWeight={600}>
              {post?.likes ?? 0}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <ChatBubbleOutline sx={{ fontSize: 16 }} />
            <Typography variant="caption" fontWeight={600}>
              {post?.comments ?? 0}
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  )
}

function PostPreview({ post }) {
  const previewPost = post ?? {
    title: '',
    description: '',
    category: '',
    language: '',
    status: 'Draft',
    likes: 0,
    comments: 0,
    imageColor: 'rgba(46, 125, 50, 0.1)',
    createdDate: 'Just now',
  }

  return (
    <Box>
      <Typography variant="subtitle2" fontWeight={700} color="text.secondary" sx={{ mb: 2 }}>
        Farmer App Preview
      </Typography>

      <Stack spacing={3}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <TabletMac sx={{ fontSize: 18, color: 'primary.main' }} />
            <Typography variant="body2" fontWeight={700}>
              Desktop Preview
            </Typography>
          </Box>
          <FarmerAppMockup post={previewPost} variant="desktop" />
        </Box>

        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <Smartphone sx={{ fontSize: 18, color: 'primary.main' }} />
            <Typography variant="body2" fontWeight={700}>
              Mobile Preview
            </Typography>
          </Box>
          <FarmerAppMockup post={previewPost} variant="mobile" />
        </Box>
      </Stack>
    </Box>
  )
}

export default PostPreview
