import { InboxOutlined } from '@mui/icons-material'
import { Box, Typography } from '@mui/material'

function EmptyState({ icon = <InboxOutlined />, title = 'No data found', description, action }) {
  return (
    <Box
      sx={{
        py: 6,
        px: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        textAlign: 'center',
        color: 'text.secondary',
      }}
    >
      <Box sx={{ color: 'primary.main', mb: 1.5, '& svg': { fontSize: 42 } }}>{icon}</Box>
      <Typography fontWeight={700} color="text.primary">
        {title}
      </Typography>
      {description ? (
        <Typography variant="body2" sx={{ mt: 0.75, maxWidth: 360 }}>
          {description}
        </Typography>
      ) : null}
      {action ? <Box sx={{ mt: 2 }}>{action}</Box> : null}
    </Box>
  )
}

export default EmptyState
