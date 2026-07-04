import { Box, Grid, Typography } from '@mui/material'
import SectionCard from '@/components/ui/SectionCard.jsx'

const regionalCards = [
  { title: 'Top States', value: 'Karnataka, Tamil Nadu' },
  { title: 'Top Districts', value: 'Bengaluru, Coimbatore' },
  { title: 'Most Active Region', value: 'South-West Cluster' },
  { title: 'Highest Registrations', value: '1,240 this month' },
]

function RegionalAnalytics() {
  return (
    <SectionCard title="Regional Analytics" subtitle="Performance by geography">
      <Grid container spacing={2}>
        {regionalCards.map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6 }}>
            <Box sx={{ p: 2, borderRadius: 3, border: '1px solid rgba(15, 23, 42, 0.08)', bgcolor: 'background.paper' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.75 }}>
                {item.title}
              </Typography>
              <Typography fontWeight={700}>{item.value}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </SectionCard>
  )
}

export default RegionalAnalytics
