import { Box, Card, CardContent, Chip, Typography } from '@mui/material'
import StatusChip from '@/components/ui/StatusChip.jsx'
import ProductImage from '@/components/products/ProductImage.jsx'
import { formatPrice } from '@/data/productsData.js'

function ProductCard({ product, onClick }) {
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
      <ProductImage product={product} size="large" />
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Typography fontWeight={700} sx={{ mb: 0.5 }}>
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {product.category} · {product.crop}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
          <Typography variant="h6" fontWeight={700} color="primary.main">
            {formatPrice(product.mrp)}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Chip label={`Stock: ${product.stock}`} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
            <StatusChip status={product.status} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

export default ProductCard
