import {
  DeleteOutline,
  EditOutlined,
  VisibilityOutlined,
} from '@mui/icons-material'
import { IconButton, Stack, Tooltip, Typography } from '@mui/material'
import DataTable from '@/components/ui/DataTable.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'
import VideoThumbnail from '@/components/videos/VideoThumbnail.jsx'
import { formatViews } from '@/data/videosData.js'

function VideoTable({ videos, onView, onEdit, onDelete, loading = false }) {
  const columns = [
    {
      id: 'thumbnail',
      label: 'Thumbnail',
      render: (row) => <VideoThumbnail video={row} />,
    },
    {
      id: 'title',
      label: 'Video Title',
      render: (row) => (
        <Typography
          fontWeight={600}
          color="text.primary"
          sx={{
            minWidth: { xs: 140, sm: 200 },
            maxWidth: { xs: 180, sm: 280 },
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {row.title}
        </Typography>
      ),
    },
    {
      id: 'category',
      label: 'Category',
      hideBelow: 'md',
      render: (row) => (
        <Typography variant="body2" fontWeight={500} color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
          {row.category}
        </Typography>
      ),
    },
    {
      id: 'language',
      label: 'Language',
      hideBelow: 'sm',
      render: (row) => (
        <Typography variant="body2" fontWeight={500}>
          {row.language}
        </Typography>
      ),
    },
    {
      id: 'views',
      label: 'Views',
      hideBelow: 'sm',
      render: (row) => (
        <Typography variant="body2" fontWeight={600}>
          {formatViews(row.views)}
        </Typography>
      ),
    },
    {
      id: 'uploadDate',
      label: 'Upload Date',
      hideBelow: 'lg',
      render: (row) => (
        <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
          {row.uploadDate}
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
            <IconButton size="small" aria-label={`View ${row.title}`} onClick={() => onView?.(row)}>
              <VisibilityOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" aria-label={`Edit ${row.title}`} onClick={() => onEdit?.(row)}>
              <EditOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              aria-label={`Delete ${row.title}`}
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
      rows={videos}
      loading={loading}
      minWidth={900}
      emptyTitle="No videos found"
      emptyDescription="Upload your first video to get started."
    />
  )
}

export default VideoTable
