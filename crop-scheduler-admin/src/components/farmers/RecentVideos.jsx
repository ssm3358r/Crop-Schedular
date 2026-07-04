import { PlayCircleOutline } from '@mui/icons-material'
import { Box, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'

function RecentVideos({ videos = [] }) {
  if (!videos.length) {
    return (
      <Box
        sx={{
          p: { xs: 2, sm: 2.5 },
          borderRadius: 3,
          border: '1px solid rgba(15, 23, 42, 0.08)',
          bgcolor: 'background.paper',
          height: '100%',
        }}
      >
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          Recent Videos
        </Typography>
        <Typography variant="body2" color="text.secondary">
          No recent videos yet.
        </Typography>
      </Box>
    )
  }

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: 3,
        border: '1px solid rgba(15, 23, 42, 0.08)',
        bgcolor: 'background.paper',
        height: '100%',
      }}
    >
      <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
        Recent Videos
      </Typography>

      <TableContainer>
        <Table size="small" aria-label="Recent videos table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary', px: 0 }}>Video</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary', px: 0 }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.secondary', px: 0 }}>Duration</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {videos.map((video) => (
              <TableRow key={video.id} hover>
                <TableCell sx={{ px: 0 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: 2,
                        bgcolor: video.color ?? 'rgba(46, 125, 50, 0.12)',
                        color: 'primary.main',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <PlayCircleOutline fontSize="small" />
                    </Box>
                    <Typography variant="body2" fontWeight={700}>
                      {video.title}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ px: 0 }}>
                  <Typography variant="body2" color="text.secondary">
                    {video.watchedOn}
                  </Typography>
                </TableCell>
                <TableCell sx={{ px: 0 }}>
                  <Chip label={video.duration} size="small" sx={{ fontWeight: 700 }} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default RecentVideos
