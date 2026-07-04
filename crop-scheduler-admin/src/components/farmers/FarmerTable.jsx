import {
  DeleteOutline,
  EditOutlined,
  VisibilityOutlined,
} from '@mui/icons-material'
import { Box, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import DataTable from '@/components/ui/DataTable.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'
import FarmerAvatar from '@/components/farmers/FarmerAvatar.jsx'

function FarmerTable({ farmers, onView, onEdit, onDelete }) {
  const columns = [
    {
      id: 'profile',
      label: 'Profile',
      render: (row) => <FarmerAvatar farmer={row} />,
    },
    {
      id: 'name',
      label: 'Farmer Name',
      render: (row) => (
        <Box sx={{ minWidth: 140 }}>
          <Typography fontWeight={700} color="text.primary">
            {row.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {row.phone}
          </Typography>
        </Box>
      ),
    },
    {
      id: 'phone',
      label: 'Phone',
      hideBelow: 'sm',
      render: (row) => (
        <Typography variant="body2" fontWeight={600} color="text.secondary">
          {row.phone}
        </Typography>
      ),
    },
    {
      id: 'village',
      label: 'Village',
      hideBelow: 'md',
      render: (row) => (
        <Typography variant="body2" color="text.secondary">
          {row.village}
        </Typography>
      ),
    },
    {
      id: 'district',
      label: 'District',
      hideBelow: 'md',
      render: (row) => (
        <Typography variant="body2" color="text.secondary">
          {row.district}
        </Typography>
      ),
    },
    {
      id: 'state',
      label: 'State',
      hideBelow: 'lg',
      render: (row) => (
        <Typography variant="body2" fontWeight={600} color="text.primary">
          {row.state}
        </Typography>
      ),
    },
    {
      id: 'primaryCrop',
      label: 'Primary Crop',
      hideBelow: 'sm',
      render: (row) => (
        <Typography variant="body2" fontWeight={700} color="primary.main">
          {row.primaryCrop}
        </Typography>
      ),
    },
    {
      id: 'farmSize',
      label: 'Farm Size',
      hideBelow: 'lg',
      render: (row) => (
        <Typography variant="body2" color="text.secondary">
          {row.farmSize}
        </Typography>
      ),
    },
    {
      id: 'registrationDate',
      label: 'Registration Date',
      hideBelow: 'lg',
      render: (row) => (
        <Typography variant="body2" color="text.secondary">
          {row.registrationDate}
        </Typography>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: (row) => <StatusChip status={row.status} />,
    },
    {
      id: 'actions',
      label: 'Actions',
      render: (row) => (
        <Stack direction="row" spacing={0.25}>
          <Tooltip title="View">
            <IconButton size="small" aria-label={`View ${row.name}`} onClick={() => onView?.(row)}>
              <VisibilityOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" aria-label={`Edit ${row.name}`} onClick={() => onEdit?.(row)}>
              <EditOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              aria-label={`Delete ${row.name}`}
              color="error"
              onClick={() => onDelete?.(row)}
            >
              <DeleteOutline fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ]

  return (
    <DataTable
      columns={columns}
      rows={farmers}
      minWidth={1400}
      emptyTitle="No Farmers Found"
      emptyDescription="Registered farmers will appear here."
    />
  )
}

export default FarmerTable
