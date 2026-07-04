import { DeleteOutline, EditOutlined, VisibilityOutlined } from '@mui/icons-material'
import { Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import DataTable from '@/components/ui/DataTable.jsx'

const priorityColors = {
  Low: { bgcolor: 'rgba(102, 187, 106, 0.16)', color: '#2E7D32' },
  Medium: { bgcolor: 'rgba(245, 158, 11, 0.14)', color: '#B45309' },
  High: { bgcolor: 'rgba(59, 130, 246, 0.12)', color: '#1D4ED8' },
  Critical: { bgcolor: 'rgba(220, 38, 38, 0.12)', color: '#DC2626' },
}

function NotificationTable({ notifications, onDelete }) {
  const columns = [
    {
      id: 'title',
      label: 'Title',
      render: (row) => (
        <Typography fontWeight={700} color="text.primary">
          {row.title}
        </Typography>
      ),
    },
    {
      id: 'category',
      label: 'Category',
      hideBelow: 'md',
      render: (row) => (
        <Typography variant="body2" color="text.secondary">
          {row.category}
        </Typography>
      ),
    },
    {
      id: 'audience',
      label: 'Audience',
      hideBelow: 'md',
      render: (row) => (
        <Typography variant="body2" color="text.secondary">
          {row.audience}
        </Typography>
      ),
    },
    {
      id: 'sentDate',
      label: 'Sent Date',
      hideBelow: 'lg',
      render: (row) => (
        <Typography variant="body2" color="text.secondary">
          {row.sentDate}
        </Typography>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: (row) => <Chip label={row.status} size="small" sx={{ fontWeight: 700 }} />,
    },
    {
      id: 'priority',
      label: 'Priority',
      render: (row) => (
        <Chip
          label={row.priority}
          size="small"
          sx={{ fontWeight: 700, ...(priorityColors[row.priority] ?? priorityColors.Low) }}
        />
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      render: (row) => (
        <Stack direction="row" spacing={0.25}>
          <Tooltip title="Preview">
            <IconButton size="small" aria-label={`Preview ${row.title}`}>
              <VisibilityOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" aria-label={`Edit ${row.title}`}>
              <EditOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" aria-label={`Delete ${row.title}`} color="error" onClick={() => onDelete?.(row.id)}>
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
      rows={notifications}
      minWidth={1000}
      emptyTitle="No Notifications Found"
      emptyDescription="Create one to begin."
    />
  )
}

export default NotificationTable
