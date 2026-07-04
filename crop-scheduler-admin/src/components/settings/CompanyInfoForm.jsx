import { Box, Grid, MenuItem, Stack, TextField, Typography } from '@mui/material'

function CompanyInfoForm() {
  return (
    <Box>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="Company Name" defaultValue="FPS Agro Solutions" />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="Email" defaultValue="contact@fpsagro.in" />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="Phone" defaultValue="+91 98765 43210" />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="Website" defaultValue="www.fpsagro.in" />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField fullWidth label="Address" multiline minRows={2} defaultValue="12 Green Valley Road, Bengaluru, Karnataka" />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="GST Number" defaultValue="29AABCF1234M1Z5" />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="Support Contact" defaultValue="support@fpsagro.in" />
        </Grid>
      </Grid>
    </Box>
  )
}

export default CompanyInfoForm
