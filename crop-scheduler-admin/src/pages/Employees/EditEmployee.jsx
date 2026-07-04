import { Box } from '@mui/material'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import EmployeeForm from '@/components/employees/EmployeeForm.jsx'

function EditEmployee() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader title="Edit Employee" subtitle="Update an existing employee record." breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Employees', path: '/employees' }, { label: 'Edit' }]} />
      <SectionCard title="Update Information" subtitle="Modify department, role, or profile details">
        <EmployeeForm mode="edit" />
      </SectionCard>
    </Box>
  )
}

export default EditEmployee
