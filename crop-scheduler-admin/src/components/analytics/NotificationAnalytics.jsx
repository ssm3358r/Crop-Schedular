import { Box, Grid, Typography } from '@mui/material'
import SectionCard from '@/components/ui/SectionCard.jsx'

const notificationStats = [
  { label: 'Sent', value: '2,154' },
  { label: 'Delivered', value: '1,982' },
  { label: 'Opened', value: '1,408' },
  { label: 'Failed', value: '42' },
]

function NotificationAnalytics() {
  return (
    <SectionCard title="Notification Analytics" subtitle="Broadcast performance overview">
      <Grid container spacing={2}>
        {notificationStats.map((item) => (
          <Grid key={item.label} size={{ xs: 12, sm: 6 }}>
            <Box sx={{ p: 2, borderRadius: 3, border: '1px solid rgba(15, 23, 42, 0.08)', bgcolor: 'background.paper' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.75 }}>
                {item.label}
              </Typography>
              <Typography fontWeight={700} color="primary.main">
                {item.value}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </SectionCard>
  )
}

export default NotificationAnalytics
