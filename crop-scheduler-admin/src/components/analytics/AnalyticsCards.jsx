import { Grid } from '@mui/material'
import StatCard from '@/components/ui/StatCard.jsx'

function AnalyticsCards({ stats = [] }) {
  return (
    <Grid container spacing={{ xs: 2, sm: 3 }}>
      {stats.map((item) => (
        <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 4, xl: 2 }}>
          <StatCard icon={item.icon} title={item.title} value={item.value} percentage={item.percentage} trend={item.trend} />
        </Grid>
      ))}
    </Grid>
  )
}

export default AnalyticsCards
