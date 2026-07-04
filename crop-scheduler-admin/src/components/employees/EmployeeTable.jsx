import { DeleteOutline, EditOutlined, VisibilityOutlined } from '@mui/icons-material'
import { Avatar, Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import DataTable from '@/components/ui/DataTable.jsx'

function EmployeeTable({ employees, onDelete }) {
  const columns = [
    {
      id: 'photo',
      label: 'Profile Photo',
      render: (row) => (
        <Avatar sx={{ width: 42, height: 42, bgcolor: 'primary.main', fontWeight: 700 }}>
          {row.photo}
        </Avatar>
      ),
    },
    {
      id: 'name',
      label: 'Employee Name',
      render: (row) => (
        <Stack spacing={0.2}>
          <Typography fontWeight={700}>{row.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {row.department}
          </Typography>
        </Stack>
      ),
    },
    {
      id: 'email',
      label: 'Email',
      hideBelow: 'md',
      render: (row) => <Typography variant="body2">{row.email}</Typography>,
    },
    {
      id: 'phone',
      label: 'Phone',
      hideBelow: 'lg',
      render: (row) => <Typography variant="body2">{row.phone}</Typography>,
    },
    {
      id: 'role',
      label: 'Role',
      render: (row) => <Typography variant="body2">{row.role}</Typography>,
    },
    {
      id: 'status',
      label: 'Status',
      render: (row) => <Chip label={row.status} size="small" color={row.status === 'Active' ? 'success' : 'default'} />,
    },
    {
      id: 'joiningDate',
      label: 'Joining Date',
      hideBelow: 'lg',
      render: (row) => <Typography variant="body2">{row.joiningDate}</Typography>,
    },
    {
      id: 'actions',
      label: 'Actions',
      render: (row) => (
        <Stack direction="row" spacing={0.25}>
          <Tooltip title="View">
            <IconButton size="small" aria-label={`View ${row.name}`}>
              <VisibilityOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" aria-label={`Edit ${row.name}`}>
              <EditOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" aria-label={`Delete ${row.name}`} color="error" onClick={() => onDelete?.(row.id)}>
              <DeleteOutline fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ]

  return <DataTable columns={columns} rows={employees} minWidth={1100} emptyTitle="No employees found" emptyDescription="Try another filter or add a new employee." />
}

export default EmployeeTable
