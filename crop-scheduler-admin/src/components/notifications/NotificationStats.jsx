import { Campaign, Drafts, EventNote, Send } from '@mui/icons-material'
import { Grid } from '@mui/material'
import StatCard from '@/components/ui/StatCard.jsx'

const statIcons = {
  total: <Campaign fontSize="large" />,
  sent: <Send fontSize="large" />,
  scheduled: <EventNote fontSize="large" />,
  draft: <Drafts fontSize="large" />,
}

function NotificationStats({ stats = [] }) {
  return (
    <Grid container spacing={{ xs: 2, sm: 3 }}>
      {stats.map((stat) => (
        <Grid key={stat.id} size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard icon={statIcons[stat.id] ?? <Campaign fontSize="large" />} title={stat.title} value={stat.value} percentage={stat.percentage} trend={stat.trend} />
        </Grid>
      ))}
    </Grid>
  )
}

export default NotificationStats
