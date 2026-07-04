import {
  CalendarMonth,
  Category,
  ChatBubbleOutline,
  FavoriteBorder,
  Language,
} from '@mui/icons-material'
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Typography,
} from '@mui/material'
import StatusChip from '@/components/ui/StatusChip.jsx'
import PostImage from '@/components/posts/PostImage.jsx'
import { formatReach } from '@/data/postsData.js'

function DetailItem({ icon, label, value }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
      <Box sx={{ color: 'primary.main', mt: 0.25 }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          {label}
        </Typography>
        <Typography variant="body2" fontWeight={600} color="text.primary">
          {value}
        </Typography>
      </Box>
    </Box>
  )
}

function PostDetailsDialog({ open, post, onClose }) {
  if (!post) {
    return null
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      <DialogTitle fontWeight={700} sx={{ pb: 1 }}>
        Post Details
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <PostImage post={post} size="large" />

        <Typography variant="h5" fontWeight={700} sx={{ mt: 2.5 }}>
          {post.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
          {post.description}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
          <StatusChip status={post.status} />
          <Chip label={post.category} size="small" sx={{ fontWeight: 600 }} />
          <Chip label={post.language} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
        </Box>

        <Divider sx={{ my: 2.5 }} />

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<FavoriteBorder fontSize="small" />} label="Likes" value={post.likes} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<ChatBubbleOutline fontSize="small" />} label="Comments" value={post.comments} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Category fontSize="small" />} label="Category" value={post.category} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Language fontSize="small" />} label="Language" value={post.language} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<CalendarMonth fontSize="small" />} label="Created Date" value={post.createdDate} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<FavoriteBorder fontSize="small" />} label="Reach" value={formatReach(post.reach)} />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default PostDetailsDialog
