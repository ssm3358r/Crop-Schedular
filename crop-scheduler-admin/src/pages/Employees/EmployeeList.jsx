import { AddCircleOutline } from '@mui/icons-material'
import { Box, Button, Grid, Stack } from '@mui/material'
import { useMemo, useState } from 'react'
import EmployeeFilters from '@/components/employees/EmployeeFilters.jsx'
import EmployeeStats from '@/components/employees/EmployeeStats.jsx'
import EmployeeTable from '@/components/employees/EmployeeTable.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'

const employeeData = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@fps.agri', phone: '+91 98765 12345', department: 'Administration', role: 'Administrator', status: 'Active', joiningDate: '2023-01-12', region: 'North', crops: ['Cotton', 'Wheat'], lastLogin: '2h ago', photo: 'AS' },
  { id: 2, name: 'Meera Nair', email: 'meera@fps.agri', phone: '+91 91234 56789', department: 'Sales', role: 'Sales Manager', status: 'Active', joiningDate: '2022-08-17', region: 'South', crops: ['Chilli', 'Groundnut'], lastLogin: '5h ago', photo: 'MN' },
  { id: 3, name: 'Rohan Das', email: 'rohan@fps.agri', phone: '+91 99887 77665', department: 'Technical', role: 'Technical Expert', status: 'On leave', joiningDate: '2021-11-04', region: 'East', crops: ['Rice', 'Maize'], lastLogin: 'Yesterday', photo: 'RD' },
  { id: 4, name: 'Sonia Malik', email: 'sonia@fps.agri', phone: '+91 93456 11223', department: 'Agronomy', role: 'Agronomist', status: 'Active', joiningDate: '2023-06-21', region: 'West', crops: ['Cotton', 'Sugarcane'], lastLogin: '3h ago', photo: 'SM' },
  { id: 5, name: 'Nikhil Rao', email: 'nikhil@fps.agri', phone: '+91 97654 32109', department: 'Support', role: 'Customer Support', status: 'Active', joiningDate: '2024-02-09', region: 'Central', crops: ['Pulses'], lastLogin: '1d ago', photo: 'NR' },
  { id: 6, name: 'Divya Patel', email: 'divya@fps.agri', phone: '+91 98765 33445', department: 'Marketing', role: 'Marketing Executive', status: 'Active', joiningDate: '2022-04-18', region: 'North', crops: ['Cotton'], lastLogin: '6h ago', photo: 'DP' },
  { id: 7, name: 'Arun Verma', email: 'arun@fps.agri', phone: '+91 96543 11234', department: 'Training', role: 'Training Officer', status: 'Active', joiningDate: '2023-09-12', region: 'South', crops: ['Vegetables'], lastLogin: '4h ago', photo: 'AV' },
  { id: 8, name: 'Kavya Menon', email: 'kavya@fps.agri', phone: '+91 98876 55121', department: 'Field Operations', role: 'Field Officer', status: 'Inactive', joiningDate: '2020-12-03', region: 'West', crops: ['Chilli', 'Rice'], lastLogin: '2w ago', photo: 'KM' },
  { id: 9, name: 'Prakash Iyer', email: 'prakash@fps.agri', phone: '+91 99654 22176', department: 'Operations', role: 'Operations Manager', status: 'Active', joiningDate: '2021-07-29', region: 'South', crops: ['Cotton', 'Maize'], lastLogin: '8h ago', photo: 'PI' },
  { id: 10, name: 'Lata Rao', email: 'lata@fps.agri', phone: '+91 90987 65432', department: 'Sales', role: 'Regional Manager', status: 'Active', joiningDate: '2022-10-16', region: 'East', crops: ['Groundnut'], lastLogin: '12h ago', photo: 'LR' },
]

function EmployeeList() {
  const [employees, setEmployees] = useState(employeeData)
  const [filters, setFilters] = useState({ search: '', department: '', role: '', status: '' })

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const search = filters.search.toLowerCase()
      const matchesSearch = !search || [employee.name, employee.email, employee.department, employee.role].join(' ').toLowerCase().includes(search)
      const matchesDepartment = !filters.department || employee.department === filters.department
      const matchesRole = !filters.role || employee.role === filters.role
      const matchesStatus = !filters.status || employee.status === filters.status
      return matchesSearch && matchesDepartment && matchesRole && matchesStatus
    })
  }, [filters, employees])

  const handleDelete = (id) => {
    setEmployees((current) => current.filter((employee) => employee.id !== id))
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Employee Management"
        subtitle="Manage company employees and administrators."
        breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Employees' }]}
        actions={
          <Button variant="contained" startIcon={<AddCircleOutline />}>
            Add Employee
          </Button>
        }
      />

      <EmployeeStats employees={employees} />

      <SectionCard title="Employee Directory" subtitle="Company staff and leadership overview">
        <Stack spacing={2}>
          <EmployeeFilters filters={filters} onChange={setFilters} />
          <EmployeeTable employees={filteredEmployees} onDelete={handleDelete} />
        </Stack>
      </SectionCard>
    </Box>
  )
}

export default EmployeeList
