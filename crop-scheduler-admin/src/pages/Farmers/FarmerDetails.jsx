import {
  CalendarMonth,
  Grass,
  Language,
  LocationOn,
  Phone,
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
  Typography,
} from '@mui/material'
import StatusChip from '@/components/ui/StatusChip.jsx'
import FarmerAvatar from '@/components/farmers/FarmerAvatar.jsx'
import { formatAddress } from '@/data/farmersData.js'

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

function FarmerDetails({ open, farmer, onClose, onViewProfile }) {
  if (!farmer) {
    return null
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle fontWeight={700} sx={{ pb: 1 }}>
        Farmer Details
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <FarmerAvatar farmer={farmer} size="large" />
          <Box>
            <Typography variant="h6" fontWeight={700}>
              {farmer.name}
            </Typography>
            <StatusChip status={farmer.status} />
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Phone fontSize="small" />} label="Phone" value={farmer.phone} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<LocationOn fontSize="small" />} label="Address" value={formatAddress(farmer)} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Grass fontSize="small" />} label="Primary Crop" value={farmer.primaryCrop} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Language fontSize="small" />} label="Language" value={farmer.preferredLanguage} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<CalendarMonth fontSize="small" />} label="Registered" value={farmer.registrationDate} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem icon={<Grass fontSize="small" />} label="Farm Size" value={farmer.farmSize} />
          </Grid>
        </Grid>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
          <Chip label={farmer.district} size="small" sx={{ fontWeight: 600 }} />
          <Chip label={farmer.state} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose} color="inherit">
          Close
        </Button>
        <Button onClick={() => onViewProfile?.(farmer)} variant="contained">
          View Profile
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default FarmerDetails
