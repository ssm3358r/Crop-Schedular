import { Box, Card, CardContent, Typography } from '@mui/material'
import StatusChip from '@/components/ui/StatusChip.jsx'
import FarmerAvatar from '@/components/farmers/FarmerAvatar.jsx'

function FarmerCard({ farmer, onClick }) {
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
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <FarmerAvatar farmer={farmer} size="large" />
          <Box sx={{ minWidth: 0 }}>
            <Typography fontWeight={700} noWrap>
              {farmer.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {farmer.phone}
            </Typography>
          </Box>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {farmer.district}, {farmer.state}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
          <Typography variant="body2" fontWeight={600} color="primary.main">
            {farmer.primaryCrop}
          </Typography>
          <StatusChip status={farmer.status} />
        </Box>
      </CardContent>
    </Card>
  )
}

export default FarmerCard
