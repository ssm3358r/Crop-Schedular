import { Box } from '@mui/material'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import EmployeeForm from '@/components/employees/EmployeeForm.jsx'

function AddEmployee() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader title="Add Employee" subtitle="Create a new employee profile for the team." breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Employees', path: '/employees' }, { label: 'Add' }]} />
      <SectionCard title="Employee Details" subtitle="Fill in the basic profile information">
        <EmployeeForm />
      </SectionCard>
    </Box>
  )
}

export default AddEmployee
