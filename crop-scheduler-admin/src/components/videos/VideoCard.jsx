import { VideoLibrary } from '@mui/icons-material'
import { Box, Card, CardContent, Typography } from '@mui/material'
import StatusChip from '@/components/ui/StatusChip.jsx'
import { formatViews } from '@/data/videosData.js'

function VideoCard({ video, onClick }) {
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
      <Box
        sx={{
          height: 140,
          bgcolor: video.thumbnailColor,
          display: 'grid',
          placeItems: 'center',
          color: 'primary.main',
        }}
      >
        <VideoLibrary sx={{ fontSize: 40 }} />
      </Box>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography fontWeight={700} sx={{ mb: 0.75 }} noWrap>
          {video.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {video.category} · {video.language}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            {formatViews(video.views)} views
          </Typography>
          <StatusChip status={video.status} />
        </Box>
      </CardContent>
    </Card>
  )
}

export default VideoCard
