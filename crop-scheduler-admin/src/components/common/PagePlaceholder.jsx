import { Paper, Typography } from '@mui/material'

function PagePlaceholder({ title, description }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: '1px solid rgba(15, 23, 42, 0.08)',
        bgcolor: 'background.paper',
      }}
    >
      <Typography variant="h5" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      <Typography color="text.secondary">{description}</Typography>
    </Paper>
  )
}

export default PagePlaceholder
