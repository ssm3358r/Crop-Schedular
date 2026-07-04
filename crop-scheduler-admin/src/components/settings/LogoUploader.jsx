import { CloudUploadOutlined } from '@mui/icons-material'
import { Box, Button, Stack, Typography } from '@mui/material'

function LogoUploader() {
  return (
    <Box sx={{ p: 2.5, borderRadius: 3, border: '1px dashed rgba(15,23,42,0.14)', bgcolor: 'rgba(15,23,42,0.03)' }}>
      <Stack spacing={1.25}>
        <Typography fontWeight={700}>Company Logo</Typography>
        <Typography variant="body2" color="text.secondary">Upload a logo for the admin portal and public-facing materials.</Typography>
        <Button variant="outlined" startIcon={<CloudUploadOutlined />} sx={{ width: 'fit-content' }}>
          Upload Logo
        </Button>
      </Stack>
    </Box>
  )
}

export default LogoUploader
