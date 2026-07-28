import {
  CalendarMonth,
  Category,
  Language,
  PlayCircleOutline,
  Visibility,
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
import VideoThumbnail from '@/components/videos/VideoThumbnail.jsx'
import { formatViews } from '@/data/videosData.js'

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

function VideoPreview({ open, video, onClose }) {
  if (!video) {
    return null
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3 },
      }}
    >
      <DialogTitle fontWeight={700} sx={{ pb: 1 }}>
        Video Details
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        {video.videoUrl ? (
          <Box
            component="video"
            controls
            src={video.videoUrl}
            poster={video.thumbnailUrl || undefined}
            sx={{ width: '100%', maxHeight: 360, borderRadius: 2, bgcolor: '#000' }}
          />
        ) : (
          <VideoThumbnail video={video} size="large" />
        )}

        <Typography variant="h5" fontWeight={700} sx={{ mt: 2.5 }}>
          {video.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
          {video.description}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
          <StatusChip status={video.status} />
          <Chip label={video.category} size="small" sx={{ fontWeight: 600 }} />
          <Chip label={video.language} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
        </Box>

        <Divider sx={{ my: 2.5 }} />

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Visibility fontSize="small" />} label="Views" value={formatViews(video.views)} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<PlayCircleOutline fontSize="small" />} label="Duration" value={video.duration} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Category fontSize="small" />} label="Category" value={video.category} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Language fontSize="small" />} label="Language" value={video.language} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem
              icon={<CalendarMonth fontSize="small" />}
              label="Publish Date"
              value={video.publishDate ?? 'Not published'}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<CalendarMonth fontSize="small" />} label="Upload Date" value={video.uploadDate} />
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

export default VideoPreview
