import { Grass, People, Spa, ToggleOn } from '@mui/icons-material'
import { Grid } from '@mui/material'
import StatCard from '@/components/ui/StatCard.jsx'
import { farmerStats } from '@/data/farmersData.js'

const statIcons = {
  total: <People fontSize="large" />,
  active: <ToggleOn fontSize="large" />,
  cotton: <Spa fontSize="large" />,
  chilli: <Grass fontSize="large" />,
}

function FarmerStats() {
  return (
    <Grid container spacing={{ xs: 2, sm: 3 }}>
      {farmerStats.map((stat) => (
        <Grid key={stat.id} size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            icon={statIcons[stat.id]}
            title={stat.title}
            value={stat.value}
            percentage={stat.percentage}
            trend={stat.trend}
          />
        </Grid>
      ))}
    </Grid>
  )
}

export default FarmerStats
