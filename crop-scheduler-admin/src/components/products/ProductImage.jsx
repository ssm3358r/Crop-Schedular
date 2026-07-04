import { Inventory2 } from '@mui/icons-material'
import { Box } from '@mui/material'

function ProductImage({ product, size = 'table' }) {
  const dimensions =
    size === 'large'
      ? { width: '100%', height: { xs: 200, sm: 280 }, maxWidth: '100%' }
      : { width: { xs: 56, sm: 72 }, height: { xs: 40, sm: 48 } }

  return (
    <Box
      role="img"
      aria-label={`${product.name} image`}
      sx={{
        ...dimensions,
        borderRadius: 1.5,
        bgcolor: product.imageColor,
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
      <Inventory2 fontSize={size === 'large' ? 'large' : 'small'} />
    </Box>
  )
}

export default ProductImage
