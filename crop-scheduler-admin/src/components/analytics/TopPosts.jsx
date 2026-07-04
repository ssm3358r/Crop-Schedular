import { ChatBubbleOutline, FavoriteBorder, ShareOutlined } from '@mui/icons-material'
import { Box, Chip, Stack, Typography } from '@mui/material'
import DataTable from '@/components/ui/DataTable.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'

const postRows = [
  { id: 1, title: 'Seasonal Planting Reminder', likes: '312', comments: '44', shares: '19', status: 'Published', image: '🌱' },
  { id: 2, title: 'Best Practices for Water Saving', likes: '289', comments: '31', shares: '14', status: 'Published', image: '💧' },
  { id: 3, title: 'Workshop Registration Open', likes: '226', comments: '27', shares: '12', status: 'Draft', image: '📢' },
]

function TopPosts() {
  const columns = [
    {
      id: 'title',
      label: 'Image',
      render: (row) => (
        <Stack direction="row" spacing={1.25} alignItems="center">
          <Box sx={{ width: 44, height: 44, borderRadius: 2, bgcolor: 'rgba(46,125,50,0.12)', display: 'grid', placeItems: 'center', fontSize: 20 }}>
            {row.image}
          </Box>
          <Box>
            <Typography fontWeight={700}>{row.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              Community post
            </Typography>
          </Box>
        </Stack>
      ),
    },
    {
      id: 'likes',
      label: 'Likes',
      render: (row) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <FavoriteBorder fontSize="small" color="action" />
          <Box>{row.likes}</Box>
        </Stack>
      ),
    },
    {
      id: 'comments',
      label: 'Comments',
      render: (row) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <ChatBubbleOutline fontSize="small" color="action" />
          <Box>{row.comments}</Box>
        </Stack>
      ),
    },
    {
      id: 'shares',
      label: 'Shares',
      render: (row) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <ShareOutlined fontSize="small" color="action" />
          <Box>{row.shares}</Box>
        </Stack>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: (row) => <Chip label={row.status} size="small" color={row.status === 'Published' ? 'success' : 'default'} />,
    },
  ]

  return (
    <SectionCard title="Top Posts" subtitle="Most engaging content updates">
      <DataTable columns={columns} rows={postRows} minWidth={760} />
    </SectionCard>
  )
}

export default TopPosts
