import { useState } from 'react'
import {
  DeleteOutline,
  EditOutlined,
  VideoLibrary,
  VisibilityOutlined,
} from '@mui/icons-material'
import { Box, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import { toast } from 'react-toastify'
import ConfirmationDialog from '@/components/ui/ConfirmationDialog.jsx'
import DataTable from '@/components/ui/DataTable.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'

function VideoThumbnail({ color, title }) {
  return (
    <Box
      role="img"
      aria-label={`${title} thumbnail`}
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
      <VideoLibrary fontSize="small" />
    </Box>
  )
}

function RecentVideosTable({ videos, minWidth = 680 }) {
  const [deleteTarget, setDeleteTarget] = useState(null)

  const handleView = (video) => {
    toast.info(`"${video.title}" preview will be available in a later phase.`)
  }

  const handleEdit = (video) => {
    toast.info(`Editing "${video.title}" will be available in a later phase.`)
  }

  const handleDeleteConfirm = () => {
    if (deleteTarget) {
      toast.success(`"${deleteTarget.title}" removed from the list (demo only).`)
      setDeleteTarget(null)
    }
  }

  const columns = [
    {
      id: 'thumbnail',
      label: 'Thumbnail',
      render: (row) => <VideoThumbnail color={row.thumbnailColor} title={row.title} />,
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
            {row.duration ?? '—'}
          </Typography>
        </Box>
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
      id: 'views',
      label: 'Views',
      hideBelow: 'sm',
      render: (row) => (
        <Typography variant="body2" fontWeight={600}>
          {row.views}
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
        rows={videos}
        minWidth={minWidth}
        emptyTitle="No recent videos"
        emptyDescription="Uploaded videos will appear here once content is added."
      />

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="Delete video?"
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

export default RecentVideosTable
