import { Box, Button, Grid, Stack, TextField } from '@mui/material'

function PasswordForm() {
  return (
    <Box>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <TextField fullWidth label="Current Password" type="password" />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="New Password" type="password" />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="Confirm Password" type="password" />
        </Grid>
      </Grid>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} justifyContent="flex-end" sx={{ mt: 2 }}>
        <Button variant="outlined">Cancel</Button>
        <Button variant="contained">Update Password</Button>
      </Stack>
    </Box>
  )
}

export default PasswordForm
