import { useState } from 'react'
import {
  Article,
  ChatBubbleOutline,
  DeleteOutline,
  EditOutlined,
  FavoriteBorder,
  VisibilityOutlined,
} from '@mui/icons-material'
import { Box, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import { toast } from 'react-toastify'
import ConfirmationDialog from '@/components/ui/ConfirmationDialog.jsx'
import DataTable from '@/components/ui/DataTable.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'

function PostImage({ color, title }) {
  return (
    <Box
      role="img"
      aria-label={`${title} cover`}
      sx={{
        width: { xs: 56, sm: 72 },
        height: { xs: 40, sm: 48 },
        borderRadius: 1.5,
        bgcolor: color,
        display: 'grid',
        placeItems: 'center',
        color: 'primary.main',
        flexShrink: 0,
        transition: (theme) => theme.transitions.create('transform'),
        '&:hover': {
          transform: 'scale(1.04)',
        },
      }}
    >
      <Article fontSize="small" />
    </Box>
  )
}

function EngagementStat({ icon, value }) {
  return (
    <Stack direction="row" alignItems="center" spacing={0.5}>
      <Box sx={{ color: 'text.secondary', display: 'grid', placeItems: 'center' }}>{icon}</Box>
      <Typography variant="body2" fontWeight={600}>
        {value}
      </Typography>
    </Stack>
  )
}

function RecentPostsTable({ posts, minWidth = 680 }) {
  const [deleteTarget, setDeleteTarget] = useState(null)

  const handleView = (post) => {
    toast.info(`"${post.title}" preview will be available in a later phase.`)
  }

  const handleEdit = (post) => {
    toast.info(`Editing "${post.title}" will be available in a later phase.`)
  }

  const handleDeleteConfirm = () => {
    if (deleteTarget) {
      toast.success(`"${deleteTarget.title}" removed from the list (demo only).`)
      setDeleteTarget(null)
    }
  }

  const columns = [
    {
      id: 'image',
      label: 'Image',
      render: (row) => <PostImage color={row.imageColor} title={row.title} />,
    },
    {
      id: 'title',
      label: 'Title',
      render: (row) => (
        <Box sx={{ minWidth: { xs: 140, sm: 200 }, maxWidth: { xs: 180, sm: 280 } }}>
          <Typography
            fontWeight={600}
            color="text.primary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {row.title}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', md: 'block' } }}>
            {row.author ?? 'Admin'}
          </Typography>
        </Box>
      ),
    },
    {
      id: 'createdDate',
      label: 'Created Date',
      hideBelow: 'md',
      render: (row) => (
        <Typography variant="body2" fontWeight={500} color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
          {row.createdDate}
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
      render: (row) => <EngagementStat icon={<FavoriteBorder sx={{ fontSize: 16 }} />} value={row.likes} />,
    },
    {
      id: 'comments',
      label: 'Comments',
      hideBelow: 'sm',
      render: (row) => (
        <EngagementStat icon={<ChatBubbleOutline sx={{ fontSize: 16 }} />} value={row.comments} />
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      render: (row) => (
        <Stack direction="row" spacing={0.25}>
          <Tooltip title="View">
            <IconButton size="small" aria-label={`View ${row.title}`} onClick={() => handleView(row)}>
              <VisibilityOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" aria-label={`Edit ${row.title}`} onClick={() => handleEdit(row)}>
              <EditOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              aria-label={`Delete ${row.title}`}
              color="error"
              onClick={() => setDeleteTarget(row)}
            >
              <DeleteOutline fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ]

  return (
    <>
      <DataTable
        columns={columns}
        rows={posts}
        minWidth={minWidth}
        emptyTitle="No recent posts"
        emptyDescription="Published posts will appear here once content is added."
      />

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="Delete post?"
        description={
          deleteTarget
            ? `Are you sure you want to remove "${deleteTarget.title}"? This is a demo action only.`
            : ''
        }
        confirmText="Delete"
        confirmColor="error"
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </>
  )
}

export default RecentPostsTable
