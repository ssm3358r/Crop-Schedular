import { useState } from 'react'
import {
  DeleteOutline,
  EditOutlined,
  VideoLibrary,
  VisibilityOutlined,
} from '@mui/icons-material'
import { Box, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import ConfirmationDialog from '@/components/ui/ConfirmationDialog.jsx'
import DataTable from '@/components/ui/DataTable.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'
import { formatViews } from '@/api/videos.js'

function VideoThumbnail({ video }) {
  return (
    <Box
      role="img"
      aria-label={`${video.title} thumbnail`}
      sx={{
        width: { xs: 56, sm: 72 },
        height: { xs: 40, sm: 48 },
        borderRadius: 1.5,
        bgcolor: video.thumbnailColor,
        overflow: 'hidden',
        display: 'grid',
        placeItems: 'center',
        color: 'primary.main',
        flexShrink: 0,
      }}
    >
      {video.thumbnailUrl ? (
        <Box component="img" src={video.thumbnailUrl} alt={`${video.title} thumbnail`} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <VideoLibrary fontSize="small" />
      )}
    </Box>
  )
}

function RecentVideosTable({ videos, minWidth = 680, loading = false }) {
  const navigate = useNavigate()
  const [deleteTarget, setDeleteTarget] = useState(null)

  const columns = [
    {
      id: 'thumbnail',
      label: 'Thumbnail',
      render: (row) => <VideoThumbnail video={row} />,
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
            {row.duration ?? '-'}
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
          {formatViews(row.views)}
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
            <IconButton size="small" aria-label={`View ${row.title}`} onClick={() => navigate(`/videos/${row.id}`)}>
              <VisibilityOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" aria-label={`Edit ${row.title}`} onClick={() => navigate(`/videos/edit/${row.id}`)}>
              <EditOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" aria-label={`Delete ${row.title}`} color="error" onClick={() => setDeleteTarget(row)}>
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
        loading={loading}
        minWidth={minWidth}
        emptyTitle="No recent videos"
        emptyDescription="Uploaded videos will appear here once content is added."
      />

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="Manage from video library"
        description={
          deleteTarget
            ? `Open the full video library to delete "${deleteTarget.title}".`
            : ''
        }
        confirmText="Open Videos"
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => navigate('/videos')}
      />
    </>
  )
}

export default RecentVideosTable
