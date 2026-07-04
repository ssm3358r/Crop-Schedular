import { Box, Checkbox, FormControlLabel, Grid, Stack, Typography } from '@mui/material'

const options = [
  { label: 'Language', value: 'English' },
  { label: 'Timezone', value: 'Asia/Kolkata' },
  { label: 'Date Format', value: 'DD/MM/YYYY' },
  { label: 'Notification Preferences', value: 'Email + SMS' },
]

function PermissionCard() {
  return (
    <Box>
      <Grid container spacing={2}>
        {options.map((option) => (
          <Grid key={option.label} size={{ xs: 12, md: 6 }}>
            <Box sx={{ p: 2, borderRadius: 3, border: '1px solid rgba(15,23,42,0.08)', bgcolor: 'background.paper' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{option.label}</Typography>
              <Typography fontWeight={700}>{option.value}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ mt: 2, p: 2, borderRadius: 3, border: '1px solid rgba(15,23,42,0.08)', bgcolor: 'background.paper' }}>
        <FormControlLabel control={<Checkbox defaultChecked />} label="Maintenance Mode" />
      </Box>
    </Box>
  )
}

export default PermissionCard
