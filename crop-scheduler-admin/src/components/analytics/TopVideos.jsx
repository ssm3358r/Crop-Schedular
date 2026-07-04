import { PlayCircleOutline, ThumbUpOutlined, VisibilityOutlined } from '@mui/icons-material'
import { Box, Chip, Stack, Typography } from '@mui/material'
import DataTable from '@/components/ui/DataTable.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'

const videoRows = [
  { id: 1, title: 'Irrigation Basics for Small Farms', views: '18.2K', likes: '1.2K', comments: '94', status: 'Live' },
  { id: 2, title: 'Organic Fertilizer Tips', views: '15.7K', likes: '986', comments: '71', status: 'Live' },
  { id: 3, title: 'Guide to Pest Prevention', views: '12.4K', likes: '845', comments: '58', status: 'Draft' },
]

function TopVideos() {
  const columns = [
    {
      id: 'title',
      label: 'Thumbnail',
      render: (row) => (
        <Stack direction="row" spacing={1.25} alignItems="center">
          <Box sx={{ width: 42, height: 42, borderRadius: 2, bgcolor: 'rgba(46,125,50,0.12)', display: 'grid', placeItems: 'center', color: 'primary.main' }}>
            <PlayCircleOutline />
          </Box>
          <Box>
            <Typography fontWeight={700}>{row.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              Farmer education video
            </Typography>
          </Box>
        </Stack>
      ),
    },
    {
      id: 'views',
      label: 'Views',
      render: (row) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <VisibilityOutlined fontSize="small" color="action" />
          <Box>{row.views}</Box>
        </Stack>
      ),
    },
    {
      id: 'likes',
      label: 'Likes',
      render: (row) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <ThumbUpOutlined fontSize="small" color="action" />
          <Box>{row.likes}</Box>
        </Stack>
      ),
    },
    {
      id: 'comments',
      label: 'Comments',
      render: (row) => <Box>{row.comments}</Box>,
    },
    {
      id: 'status',
      label: 'Status',
      render: (row) => <Chip label={row.status} size="small" color={row.status === 'Live' ? 'success' : 'default'} />,
    },
  ]

  return (
    <SectionCard title="Top Videos" subtitle="Most watched educational content">
      <DataTable columns={columns} rows={videoRows} minWidth={760} />
    </SectionCard>
  )
}

export default TopVideos
