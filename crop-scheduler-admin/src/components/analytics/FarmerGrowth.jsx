import { Box, Typography } from '@mui/material'
import SectionCard from '@/components/ui/SectionCard.jsx'

function FarmerGrowth() {
  return (
    <SectionCard title="Farmer Growth" subtitle="Forecasted seasonal growth pattern">
      <Box
        sx={{
          minHeight: 260,
          borderRadius: 3,
          bgcolor: 'linear-gradient(135deg, rgba(46,125,50,0.1), rgba(102,187,106,0.15))',
          p: 3,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 1.5,
        }}
      >
        <Typography variant="h6" fontWeight={700}>
          Seasonal trend placeholder
        </Typography>
        <Typography variant="body2" color="text.secondary">
          A chart will replace this section when the backend analytics feed is ready.
        </Typography>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 1 }}>
          {['Jan', 'Feb', 'Mar', 'Apr', 'May'].map((month) => (
            <Box key={month} sx={{ px: 1.5, py: 0.75, borderRadius: 999, bgcolor: 'background.paper', color: 'primary.main', fontWeight: 700 }}>
              {month}
            </Box>
          ))}
        </Box>
      </Box>
    </SectionCard>
  )
}

export default FarmerGrowth
