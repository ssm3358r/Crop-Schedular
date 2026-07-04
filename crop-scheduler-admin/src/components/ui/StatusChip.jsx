import { Chip } from '@mui/material'

const statusStyles = {
  Published: {
    bgcolor: 'rgba(46, 125, 50, 0.12)',
    color: '#2E7D32',
  },
  Draft: {
    bgcolor: 'rgba(100, 116, 139, 0.12)',
    color: '#475569',
  },
  Active: {
    bgcolor: 'rgba(102, 187, 106, 0.16)',
    color: '#2E7D32',
  },
  Inactive: {
    bgcolor: 'rgba(148, 163, 184, 0.16)',
    color: '#64748B',
  },
  Pending: {
    bgcolor: 'rgba(245, 158, 11, 0.14)',
    color: '#B45309',
  },
  Scheduled: {
    bgcolor: 'rgba(59, 130, 246, 0.12)',
    color: '#1D4ED8',
  },
  Archived: {
    bgcolor: 'rgba(148, 163, 184, 0.16)',
    color: '#64748B',
  },
}

function StatusChip({ status }) {
  return (
    <Chip
      label={status}
      size="small"
      sx={{
        height: 26,
        fontWeight: 700,
        borderRadius: 999,
        ...(statusStyles[status] ?? statusStyles.Draft),
      }}
    />
  )
}

export default StatusChip
