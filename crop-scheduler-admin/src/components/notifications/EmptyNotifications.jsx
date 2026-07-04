import { AddCircleOutline, InboxOutlined } from '@mui/icons-material'
import { Box, Button, Typography } from '@mui/material'

function EmptyNotifications({ onCreate }) {
  return (
    <Box
      sx={{
        border: '1px dashed rgba(15, 23, 42, 0.14)',
        borderRadius: 3,
        p: { xs: 3, md: 4 },
        textAlign: 'center',
        bgcolor: 'rgba(15, 23, 42, 0.025)',
      }}
    >
      <InboxOutlined sx={{ fontSize: 38, color: 'primary.main', mb: 1.5 }} />
      <Typography variant="h6" gutterBottom>
        No notifications yet
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Create your first broadcast for farmers, regions, or crop groups.
      </Typography>
      <Button variant="contained" startIcon={<AddCircleOutline />} onClick={onCreate}>
        Create Notification
      </Button>
    </Box>
  )
}

export default EmptyNotifications
