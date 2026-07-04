import { People, Refresh } from '@mui/icons-material'
import { Box, Button, Typography } from '@mui/material'

function EmptyFarmers({ onRefresh }) {
  return (
    <Box
      sx={{
        py: { xs: 5, sm: 8 },
        px: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        borderRadius: 3,
        border: '2px dashed rgba(46, 125, 50, 0.2)',
        bgcolor: 'rgba(46, 125, 50, 0.04)',
      }}
    >
      <Box
        sx={{
          width: 88,
          height: 88,
          borderRadius: '50%',
          bgcolor: 'rgba(46, 125, 50, 0.12)',
          color: 'primary.main',
          display: 'grid',
          placeItems: 'center',
          mb: 2,
        }}
      >
        <People sx={{ fontSize: 42 }} />
      </Box>

      <Typography variant="h6" fontWeight={700} color="text.primary">
        No Farmers Found
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: 360 }}>
        Farmers registered through the FPS mobile app will appear here for management and support.
      </Typography>

      <Button variant="contained" startIcon={<Refresh />} sx={{ mt: 3 }} onClick={onRefresh}>
        Refresh
      </Button>
    </Box>
  )
}

export default EmptyFarmers
