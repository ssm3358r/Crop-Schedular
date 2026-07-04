import { Box, Grid, Typography } from '@mui/material'
import ProductImage from '@/components/products/ProductImage.jsx'

function ImageGallery({ product, selectedIndex = 0, onSelect }) {
  const colors = product.galleryColors ?? [product.imageColor]

  return (
    <Box>
      <ProductImage product={{ ...product, imageColor: colors[selectedIndex] ?? product.imageColor }} size="large" />

      <Grid container spacing={1.5} sx={{ mt: 1.5 }}>
        {colors.map((color, index) => (
          <Grid key={index} size={{ xs: 4, sm: 3 }}>
            <Box
              onClick={() => onSelect?.(index)}
              sx={{
                height: 64,
                borderRadius: 2,
                bgcolor: color,
                border: selectedIndex === index ? '2px solid' : '2px solid transparent',
                borderColor: selectedIndex === index ? 'primary.main' : 'transparent',
                cursor: onSelect ? 'pointer' : 'default',
                display: 'grid',
                placeItems: 'center',
                color: 'primary.main',
                transition: (theme) => theme.transitions.create(['border-color', 'transform']),
                '&:hover': onSelect
                  ? {
                      transform: 'scale(1.03)',
                      borderColor: 'primary.light',
                    }
                  : {},
              }}
            >
              <Typography variant="caption" fontWeight={700}>
                {index + 1}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default ImageGallery
