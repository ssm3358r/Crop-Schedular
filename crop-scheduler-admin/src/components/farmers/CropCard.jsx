import { Grass, Spa } from '@mui/icons-material'
import { Box, Card, CardContent, Typography } from '@mui/material'

const cropIcons = {
  Cotton: Spa,
  Chilli: Grass,
}

function CropCard({ crop }) {
  const Icon = cropIcons[crop.name] ?? Grass
  const harvestDate = crop.harvestDate ?? 'Dec 15, 2025'

  return (
    <Card
      sx={{
        height: '100%',
        transition: (theme) =>
          theme.transitions.create(['box-shadow', 'transform'], {
            duration: theme.transitions.duration.short,
          }),
        '&:hover': {
          transform: { xs: 'none', sm: 'translateY(-3px)' },
          boxShadow: { xs: '0 10px 30px rgba(15, 23, 42, 0.08)', sm: '0 14px 28px rgba(15, 23, 42, 0.1)' },
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              bgcolor: crop.color ?? 'rgba(46, 125, 50, 0.1)',
              color: 'primary.main',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Icon />
          </Box>
          <Box>
            <Typography fontWeight={700}>{crop.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              Crop performance snapshot
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gap: 1.1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Area
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {crop.area}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Current Stage
            </Typography>
            <Typography variant="body2" fontWeight={700} color="primary.main">
              {crop.stage}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Sowing Date
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {crop.sowingDate}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Harvest Date
            </Typography>
            <Typography variant="body2" fontWeight={600}>
              {harvestDate}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

export default CropCard
