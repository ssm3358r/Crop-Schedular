import { Assessment, CalendarToday, Download, TrendingUp } from '@mui/icons-material'
import { Box, Button, Chip, Grid, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import AnalyticsCards from '@/components/analytics/AnalyticsCards.jsx'
import ChartPlaceholder from '@/components/analytics/ChartPlaceholder.jsx'
import ExportDialog from '@/components/analytics/ExportDialog.jsx'
import FarmerGrowth from '@/components/analytics/FarmerGrowth.jsx'
import NotificationAnalytics from '@/components/analytics/NotificationAnalytics.jsx'
import RegionalAnalytics from '@/components/analytics/RegionalAnalytics.jsx'
import TopPosts from '@/components/analytics/TopPosts.jsx'
import TopProducts from '@/components/analytics/TopProducts.jsx'
import TopVideos from '@/components/analytics/TopVideos.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'

const analyticsStats = [
  { title: 'Total Farmers', value: '4,280', percentage: '+12%', trend: 'up', icon: <Assessment /> },
  { title: 'Active Farmers', value: '3,651', percentage: '+8%', trend: 'up', icon: <TrendingUp /> },
  { title: 'Total Products', value: '1,240', percentage: '+5%', trend: 'up', icon: <Assessment /> },
  { title: 'Total Videos', value: '312', percentage: '+10%', trend: 'up', icon: <Assessment /> },
  { title: 'Total Posts', value: '894', percentage: '+6%', trend: 'up', icon: <Assessment /> },
  { title: 'Notifications Sent', value: '2,154', percentage: '+14%', trend: 'up', icon: <Assessment /> },
]

const chartItems = [
  { title: 'Farmer Growth', subtitle: 'Seasonal growth trends' },
  { title: 'Video Views', subtitle: 'Engagement insights' },
  { title: 'Product Popularity', subtitle: 'Demand by category' },
  { title: 'Post Engagement', subtitle: 'Likes and shares' },
  { title: 'Notification Reach', subtitle: 'Broadcast delivery' },
]

function AnalyticsDashboard() {
  const [exportDialogOpen, setExportDialogOpen] = useState(false)
  const [dateRange, setDateRange] = useState('Last 30 Days')

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Analytics Dashboard"
        subtitle="Monitor farmer engagement and business insights."
        breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Analytics' }]}
        actions={
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
            <Button variant="outlined" startIcon={<CalendarToday />} sx={{ borderColor: 'divider' }}>
              {dateRange}
            </Button>
            <Button variant="contained" startIcon={<Download />} onClick={() => setExportDialogOpen(true)}>
              Export Report
            </Button>
          </Stack>
        }
      />

      <AnalyticsCards stats={analyticsStats} />

      <SectionCard title="Charts Overview" subtitle="Interactive analytics will be connected after the backend is ready.">
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, xl: 6 }}>
            <FarmerGrowth />
          </Grid>
          {chartItems.slice(1).map((item) => (
            <Grid key={item.title} size={{ xs: 12, md: 6, xl: 4 }}>
              <ChartPlaceholder title={item.title} subtitle={item.subtitle} />
            </Grid>
          ))}
        </Grid>
      </SectionCard>

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <TopVideos />
        </Grid>
        <Grid size={{ xs: 12, lg: 5 }}>
          <TopProducts />
        </Grid>
      </Grid>

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <TopPosts />
        </Grid>
        <Grid size={{ xs: 12, lg: 5 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            <RegionalAnalytics />
            <NotificationAnalytics />
            <SectionCard title="Crop Analytics" subtitle="Farmer mix by crop preference">
              <Grid container spacing={2}>
                {[
                  { label: 'Cotton Farmers', value: '42%', highlight: '#2E7D32' },
                  { label: 'Chilli Farmers', value: '31%', highlight: '#66BB6A' },
                  { label: 'Mixed Crop Farmers', value: '27%', highlight: '#1B5E20' },
                ].map((item) => (
                  <Grid key={item.label} size={{ xs: 12, sm: 4 }}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 3,
                        border: '1px solid rgba(15, 23, 42, 0.08)',
                        bgcolor: 'background.paper',
                        textAlign: 'center',
                      }}
                    >
                      <Typography variant="h4" fontWeight={700} color={item.highlight}>
                        {item.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {item.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>

      <SectionCard title="Recent Reports" subtitle="Latest downloadable insights and summaries">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {['Performance Summary', 'Video Engagement', 'Regional Growth', 'Crop Advisory'].map((item) => (
            <Chip key={item} label={item} color="primary" variant="outlined" />
          ))}
        </Box>
      </SectionCard>

      <ExportDialog open={exportDialogOpen} onClose={() => setExportDialogOpen(false)} dateRange={dateRange} onDateRangeChange={setDateRange} />
    </Box>
  )
}

export default AnalyticsDashboard
