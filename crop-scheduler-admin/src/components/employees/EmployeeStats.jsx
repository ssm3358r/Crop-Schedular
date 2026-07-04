import { Group, ManageAccounts, Person, SupportAgent } from '@mui/icons-material'
import { Grid } from '@mui/material'
import StatCard from '@/components/ui/StatCard.jsx'

function EmployeeStats({ employees = [] }) {
  const stats = [
    { title: 'Total Employees', value: employees.length, percentage: '+8%', trend: 'up', icon: <Group /> },
    { title: 'Administrators', value: employees.filter((employee) => employee.role === 'Administrator').length, percentage: '+2%', trend: 'up', icon: <ManageAccounts /> },
    { title: 'Managers', value: employees.filter((employee) => employee.role.includes('Manager')).length, percentage: '+4%', trend: 'up', icon: <Person /> },
    { title: 'Support Staff', value: employees.filter((employee) => employee.department === 'Support').length, percentage: '+3%', trend: 'up', icon: <SupportAgent /> },
  ]

  return (
    <Grid container spacing={{ xs: 2, sm: 3 }}>
      {stats.map((stat) => (
        <Grid key={stat.title} size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard icon={stat.icon} title={stat.title} value={stat.value} percentage={stat.percentage} trend={stat.trend} />
        </Grid>
      ))}
    </Grid>
  )
}

export default EmployeeStats
