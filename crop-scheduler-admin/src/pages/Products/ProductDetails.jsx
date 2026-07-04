import { useState } from 'react'
import { ArrowBack, EditOutlined, WarningAmber } from '@mui/icons-material'
import {
  Box,
  Button,
  Chip,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'
import ImageGallery from '@/components/products/ImageGallery.jsx'
import ProductPreview from '@/components/products/ProductPreview.jsx'
import { formatPrice, getProductById } from '@/data/productsData.js'

function DetailRow({ label, value }) {
  return (
    <Box sx={{ py: 1.5, borderBottom: '1px solid rgba(15, 23, 42, 0.06)' }}>
      <Typography variant="caption" color="text.secondary" fontWeight={600}>
        {label}
      </Typography>
      <Typography variant="body1" fontWeight={600} sx={{ mt: 0.25 }}>
        {value}
      </Typography>
    </Box>
  )
}

function ProductDetails() {
  const navigate = useNavigate()
  const { id } = useParams()
  const product = getProductById(id)
  const [galleryIndex, setGalleryIndex] = useState(0)

  if (!product) {
    return (
      <Box sx={{ py: 4, textAlign: 'center', color: 'text.secondary' }}>
        Product not found.
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title={product.name}
        subtitle="Complete product information and farmer app preview."
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Products', path: '/products' },
          { label: product.name },
        ]}
        actions={
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<ArrowBack />}
              onClick={() => navigate('/products')}
            >
              Back
            </Button>
            <Button
              variant="contained"
              startIcon={<EditOutlined />}
              onClick={() => navigate(`/products/edit/${product.id}`)}
            >
              Edit Product
            </Button>
          </Stack>
        }
      />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            <SectionCard title="Product Gallery">
              <ImageGallery product={product} selectedIndex={galleryIndex} onSelect={setGalleryIndex} />
            </SectionCard>

            <SectionCard title="Description">
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                {product.shortDescription}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {product.description}
              </Typography>
            </SectionCard>

            <SectionCard title="Benefits">
              <List dense>
                {product.benefits.map((benefit) => (
                  <ListItem key={benefit} disablePadding sx={{ py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 28 }}>
                      <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'primary.main' }} />
                    </ListItemIcon>
                    <ListItemText primary={benefit} />
                  </ListItem>
                ))}
              </List>
            </SectionCard>

            <SectionCard title="Usage Instructions">
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {product.usageInstructions}
              </Typography>
            </SectionCard>

            <SectionCard title="Safety Precautions">
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, p: 2, borderRadius: 2, bgcolor: 'rgba(245, 158, 11, 0.08)' }}>
                <WarningAmber sx={{ color: '#B45309' }} />
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {product.safetyPrecautions}
                </Typography>
              </Box>
            </SectionCard>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            <SectionCard title="Product Info">
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                <StatusChip status={product.status} />
                <Chip label={product.category} size="small" sx={{ fontWeight: 600 }} />
                <Chip label={product.crop} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
              </Box>
              <DetailRow label="MRP" value={formatPrice(product.mrp)} />
              <DetailRow label="Pack Size" value={product.packSize} />
              <DetailRow label="Stock" value={product.stock} />
              <DetailRow label="Category" value={product.category} />
              <DetailRow label="Crop" value={product.crop} />
              <DetailRow label="Created Date" value={product.createdDate} />
            </SectionCard>

            <SectionCard title="Farmer App Preview">
              <ProductPreview product={product} />
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ProductDetails
