import { CheckCircleOutline, CloudUpload, ErrorOutline } from '@mui/icons-material'
import { Box, LinearProgress, Typography } from '@mui/material'

const stateConfig = {
  uploading: {
    icon: CloudUpload,
    title: 'Uploading...',
    color: 'primary.main',
    bgcolor: 'rgba(46, 125, 50, 0.08)',
  },
  success: {
    icon: CheckCircleOutline,
    title: 'Upload complete',
    color: 'primary.main',
    bgcolor: 'rgba(46, 125, 50, 0.08)',
  },
  error: {
    icon: ErrorOutline,
    title: 'Upload failed',
    color: 'error.main',
    bgcolor: 'rgba(239, 68, 68, 0.08)',
  },
}

function UploadProgress({ status = 'uploading', progress = 65 }) {
  const config = stateConfig[status] ?? stateConfig.uploading
  const Icon = config.icon

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: 3,
        border: '1px solid rgba(15, 23, 42, 0.08)',
        bgcolor: config.bgcolor,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: status === 'uploading' ? 2 : 0 }}>
        <Icon sx={{ color: config.color }} />
        <Box sx={{ flexGrow: 1 }}>
          <Typography fontWeight={700} color="text.primary">
            {config.title}
          </Typography>
          {status === 'uploading' ? (
            <Typography variant="body2" color="text.secondary">
              {progress}% complete
            </Typography>
          ) : null}
          {status === 'success' ? (
            <Typography variant="body2" color="text.secondary">
              Your video has been uploaded successfully.
            </Typography>
          ) : null}
          {status === 'error' ? (
            <Typography variant="body2" color="error.main">
              Something went wrong. Please try again.
            </Typography>
          ) : null}
        </Box>
      </Box>

      {status === 'uploading' ? (
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 8,
            borderRadius: 999,
            bgcolor: 'rgba(15, 23, 42, 0.08)',
            '& .MuiLinearProgress-bar': {
              borderRadius: 999,
            },
          }}
        />
      ) : null}
    </Box>
  )
}

export default UploadProgress
