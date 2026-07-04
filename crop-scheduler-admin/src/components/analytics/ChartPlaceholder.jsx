import { BarChartOutlined } from '@mui/icons-material'
import { Box, Typography } from '@mui/material'
import SectionCard from '@/components/ui/SectionCard.jsx'

function ChartPlaceholder({ title, subtitle }) {
  return (
    <SectionCard title={title} subtitle={subtitle}>
      <Box
        sx={{
          minHeight: 220,
          borderRadius: 3,
          border: '1px dashed rgba(15, 23, 42, 0.14)',
          bgcolor: 'rgba(15, 23, 42, 0.03)',
          p: 3,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          gap: 1.5,
        }}
      >
        <BarChartOutlined sx={{ fontSize: 40, color: 'primary.main' }} />
        <Typography variant="h6" fontWeight={700}>
          Charts will be integrated after backend implementation.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          This placeholder is ready for the upcoming live analytics feed.
        </Typography>
      </Box>
    </SectionCard>
  )
}

export default ChartPlaceholder
