import { CheckCircle, Smartphone } from '@mui/icons-material'
import { Box, Chip, Divider, Stack, Typography } from '@mui/material'
import StatusChip from '@/components/ui/StatusChip.jsx'
import ProductImage from '@/components/products/ProductImage.jsx'
import { formatPrice } from '@/data/productsData.js'

function ProductPreview({ product }) {
  const preview = product ?? {
    name: 'Product Name',
    shortDescription: 'Short description will appear here.',
    description: 'Full product description will appear here for farmers.',
    category: 'Category',
    crop: 'Crop',
    mrp: 0,
    packSize: 'Pack Size',
    status: 'Active',
    benefits: ['Benefit 1', 'Benefit 2'],
    imageColor: 'rgba(46, 125, 50, 0.1)',
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <Smartphone sx={{ fontSize: 18, color: 'primary.main' }} />
        <Typography variant="subtitle2" fontWeight={700} color="text.secondary">
          Farmer App Preview
        </Typography>
      </Box>

      <Box
        sx={{
          maxWidth: 320,
          mx: 'auto',
          borderRadius: 4,
          border: '1px solid rgba(15, 23, 42, 0.12)',
          bgcolor: '#FAFBFC',
          overflow: 'hidden',
          boxShadow: '0 12px 32px rgba(15, 23, 42, 0.1)',
        }}
      >
        <Box sx={{ py: 0.75, display: 'flex', justifyContent: 'center' }}>
          <Box sx={{ width: 40, height: 4, borderRadius: 999, bgcolor: 'rgba(15, 23, 42, 0.15)' }} />
        </Box>

        <Box sx={{ px: 1.5, py: 1, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
          <Typography variant="caption" fontWeight={700}>
            FPS Farmer App — Products
          </Typography>
        </Box>

        <Box sx={{ p: 1.5 }}>
          <ProductImage product={preview} size="large" />

          <Typography fontWeight={700} sx={{ mt: 1.5, fontSize: '0.95rem' }}>
            {preview.name}
          </Typography>

          <Typography variant="h6" fontWeight={700} color="primary.main" sx={{ mt: 0.5 }}>
            {preview.mrp ? formatPrice(preview.mrp) : '₹0'}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            {preview.packSize} · {preview.crop}
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
            {preview.category ? <Chip label={preview.category} size="small" sx={{ fontWeight: 600, fontSize: '0.7rem' }} /> : null}
            {preview.status ? <StatusChip status={preview.status} /> : null}
          </Box>

          <Divider sx={{ my: 1.5 }} />

          <Typography variant="caption" fontWeight={700} color="text.secondary">
            Benefits
          </Typography>
          <Stack spacing={0.5} sx={{ mt: 0.75 }}>
            {(preview.benefits ?? []).slice(0, 3).map((benefit) => (
              <Box key={benefit} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <CheckCircle sx={{ fontSize: 14, color: 'primary.main' }} />
                <Typography variant="caption">{benefit}</Typography>
              </Box>
            ))}
          </Stack>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              mt: 1.5,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.6,
            }}
          >
            {preview.shortDescription || preview.description}
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export default ProductPreview
