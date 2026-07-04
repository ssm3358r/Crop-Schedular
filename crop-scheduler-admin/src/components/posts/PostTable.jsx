import {
  DeleteOutline,
  EditOutlined,
  VisibilityOutlined,
} from '@mui/icons-material'
import { IconButton, Stack, Tooltip, Typography } from '@mui/material'
import DataTable from '@/components/ui/DataTable.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'
import PostImage from '@/components/posts/PostImage.jsx'

function EngagementStat({ value }) {
  return (
    <Typography variant="body2" fontWeight={600}>
      {value}
    </Typography>
  )
}

function PostTable({ posts, onView, onEdit, onDelete }) {
  const columns = [
    {
      id: 'image',
      label: 'Image',
      render: (row) => <PostImage post={row} />,
    },
    {
      id: 'title',
      label: 'Title',
      render: (row) => (
        <Typography
          fontWeight={600}
          color="text.primary"
          sx={{
            minWidth: { xs: 140, sm: 200 },
            maxWidth: { xs: 200, sm: 300 },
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
      id: 'createdDate',
      label: 'Created Date',
      hideBelow: 'lg',
      render: (row) => (
        <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
          {row.createdDate}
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
      id: 'status',
      label: 'Status',
      render: (row) => <StatusChip status={row.status} />,
    },
    {
      id: 'likes',
      label: 'Likes',
      hideBelow: 'sm',
      render: (row) => <EngagementStat value={row.likes} />,
    },
    {
      id: 'comments',
      label: 'Comments',
      hideBelow: 'sm',
      render: (row) => <EngagementStat value={row.comments} />,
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
      rows={posts}
      minWidth={960}
      emptyTitle="No posts available"
      emptyDescription="Create your first post to engage farmers."
    />
  )
}

export default PostTable
