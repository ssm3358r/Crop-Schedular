import { VideoLibrary } from '@mui/icons-material'
import { Box } from '@mui/material'

function VideoThumbnail({ video, size = 'table' }) {
  const dimensions =
    size === 'large'
      ? { width: '100%', height: { xs: 220, sm: 320 }, maxWidth: '100%' }
      : { width: { xs: 56, sm: 72 }, height: { xs: 40, sm: 48 } }

  return (
    <Box
      role="img"
      aria-label={`${video.title} thumbnail`}
      sx={{
        ...dimensions,
        borderRadius: 1.5,
        bgcolor: video.thumbnailColor,
        overflow: 'hidden',
        display: 'grid',
        placeItems: 'center',
        color: 'primary.main',
        flexShrink: 0,
        transition: (theme) => theme.transitions.create('transform'),
        '&:hover': {
          transform: size === 'table' ? 'scale(1.04)' : 'none',
        },
      }}
    >
      {video.thumbnailUrl ? (
        <Box
          component="img"
          src={video.thumbnailUrl}
          alt={`${video.title} thumbnail`}
          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <VideoLibrary fontSize={size === 'large' ? 'large' : 'small'} />
      )}
    </Box>
  )
}

export default VideoThumbnail
