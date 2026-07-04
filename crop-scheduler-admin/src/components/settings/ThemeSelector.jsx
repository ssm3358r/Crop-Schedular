import { Box, FormControl, Grid, InputLabel, MenuItem, Select, Typography } from '@mui/material'

function ThemeSelector() {
  return (
    <Box sx={{ mt: 2 }}>
      <Typography fontWeight={700} sx={{ mb: 1.5 }}>Branding Preferences</Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Primary Color</InputLabel>
            <Select value="#2E7D32" label="Primary Color">
              <MenuItem value="#2E7D32">Green</MenuItem>
              <MenuItem value="#1B5E20">Deep Green</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Secondary Color</InputLabel>
            <Select value="#66BB6A" label="Secondary Color">
              <MenuItem value="#66BB6A">Light Green</MenuItem>
              <MenuItem value="#4CAF50">Medium Green</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>
      <Box sx={{ mt: 2, p: 2, borderRadius: 3, border: '1px solid rgba(15,23,42,0.08)', bgcolor: 'background.paper' }}>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Theme Preview</Typography>
        <Box sx={{ height: 72, borderRadius: 2, bgcolor: 'linear-gradient(90deg, #2E7D32 0%, #66BB6A 100%)' }} />
      </Box>
    </Box>
  )
}

export default ThemeSelector
