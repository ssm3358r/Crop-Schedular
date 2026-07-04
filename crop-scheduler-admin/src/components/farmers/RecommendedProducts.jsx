import { ArrowForward } from '@mui/icons-material'
import { Box, Button, Card, CardContent, Chip, Grid, Typography } from '@mui/material'
import ProductImage from '@/components/products/ProductImage.jsx'

const fallbackProducts = [
  { id: 101, name: 'FPS Bio Fertilizer', category: 'Bio Fertilizer', color: '#E8F5E9' },
  { id: 102, name: 'NPK 19:19:19', category: 'Fertilizer', color: '#E3F2FD' },
  { id: 103, name: 'Organic Pesticide', category: 'Organic', color: '#F1F8E9' },
  { id: 104, name: 'Soil Conditioner', category: 'Soil Conditioner', color: '#EFEBE9' },
]

function RecommendedProducts({ products = [] }) {
  const displayProducts = [...products].slice(0, 4)
  const paddedProducts = displayProducts.length >= 4 ? displayProducts : [...displayProducts, ...fallbackProducts].slice(0, 4)

  return (
    <Grid container spacing={2}>
      {paddedProducts.map((product) => (
        <Grid key={product.id} size={{ xs: 12, sm: 6, lg: 3 }}>
          <Card
            sx={{
              height: '100%',
              transition: (theme) => theme.transitions.create(['box-shadow', 'transform']),
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 16px 36px rgba(15, 23, 42, 0.12)',
              },
            }}
          >
            <CardContent sx={{ p: { xs: 2, sm: 2.5 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
              <ProductImage product={{ name: product.name, imageColor: product.color ?? 'rgba(46, 125, 50, 0.12)' }} size="large" />
              <Typography fontWeight={700} sx={{ mb: 0.5 }}>
                {product.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                Suggested for this farmer’s crop cycle
              </Typography>
              <Chip label={product.category} size="small" sx={{ mb: 2, fontWeight: 700, alignSelf: 'flex-start' }} />
              <Button variant="outlined" endIcon={<ArrowForward />} fullWidth sx={{ mt: 'auto' }}>
                View
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default RecommendedProducts
