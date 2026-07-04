import {
  Category,
  Grass,
  Inventory,
  LocalOffer,
  WarningAmber,
} from '@mui/icons-material'
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material'
import StatusChip from '@/components/ui/StatusChip.jsx'
import ImageGallery from '@/components/products/ImageGallery.jsx'
import { formatPrice } from '@/data/productsData.js'

function DetailItem({ icon, label, value }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
      <Box sx={{ color: 'primary.main', mt: 0.25 }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          {label}
        </Typography>
        <Typography variant="body2" fontWeight={600} color="text.primary">
          {value}
        </Typography>
      </Box>
    </Box>
  )
}

function ProductDetailsDialog({ open, product, onClose }) {
  if (!product) {
    return null
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle fontWeight={700} sx={{ pb: 1 }}>
        Product Details
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <ImageGallery product={product} />

        <Typography variant="h5" fontWeight={700} sx={{ mt: 2.5 }}>
          {product.name}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
          {product.description}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
          <StatusChip status={product.status} />
          <Chip label={product.category} size="small" sx={{ fontWeight: 600 }} />
          <Chip label={product.crop} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
        </Box>

        <Divider sx={{ my: 2.5 }} />

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<LocalOffer fontSize="small" />} label="MRP" value={formatPrice(product.mrp)} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Inventory fontSize="small" />} label="Pack Size" value={product.packSize} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Inventory fontSize="small" />} label="Stock" value={product.stock} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Category fontSize="small" />} label="Category" value={product.category} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Grass fontSize="small" />} label="Crop" value={product.crop} />
          </Grid>
        </Grid>

        <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2.5, mb: 1 }}>
          Benefits
        </Typography>
        <List dense disablePadding>
          {product.benefits.map((benefit) => (
            <ListItem key={benefit} disablePadding sx={{ py: 0.25 }}>
              <ListItemIcon sx={{ minWidth: 28 }}>
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'primary.main' }} />
              </ListItemIcon>
              <ListItemText primary={benefit} primaryTypographyProps={{ variant: 'body2' }} />
            </ListItem>
          ))}
        </List>

        <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2, mb: 0.5 }}>
          Usage Instructions
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
          {product.usageInstructions}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mt: 2, p: 1.5, borderRadius: 2, bgcolor: 'rgba(245, 158, 11, 0.08)' }}>
          <WarningAmber sx={{ color: '#B45309', fontSize: 20, mt: 0.25 }} />
          <Box>
            <Typography variant="caption" fontWeight={700} color="#B45309">
              Safety Precautions
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
              {product.safetyPrecautions}
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ProductDetailsDialog
