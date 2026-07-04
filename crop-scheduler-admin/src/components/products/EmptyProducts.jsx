import { Add, Inventory2 } from '@mui/icons-material'
import { Box, Button, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

function EmptyProducts() {
  const navigate = useNavigate()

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
        <Inventory2 sx={{ fontSize: 42 }} />
      </Box>

      <Typography variant="h6" fontWeight={700} color="text.primary">
        No products found
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: 360 }}>
        Add FPS fertilizers, pesticides, and crop care products to the catalog for farmer recommendations.
      </Typography>

      <Button
        variant="contained"
        startIcon={<Add />}
        sx={{ mt: 3 }}
        onClick={() => navigate('/products/add')}
      >
        Add First Product
      </Button>
    </Box>
  )
}

export default EmptyProducts
