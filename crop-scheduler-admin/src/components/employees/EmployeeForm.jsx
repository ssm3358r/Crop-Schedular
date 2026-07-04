import { Box, Button, FormControl, Grid, InputLabel, MenuItem, Select, Stack, TextField, Typography } from '@mui/material'

function EmployeeForm({ mode = 'create' }) {
  return (
    <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="Full Name" defaultValue={mode === 'edit' ? 'Aarav Sharma' : ''} />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="Email" defaultValue={mode === 'edit' ? 'aarav@fps.agri' : ''} />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField fullWidth label="Phone" defaultValue={mode === 'edit' ? '+91 98765 12345' : ''} />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl fullWidth>
            <InputLabel>Department</InputLabel>
            <Select defaultValue={mode === 'edit' ? 'Administration' : ''} label="Department">
              <MenuItem value="Administration">Administration</MenuItem>
              <MenuItem value="Sales">Sales</MenuItem>
              <MenuItem value="Technical">Technical</MenuItem>
              <MenuItem value="Agronomy">Agronomy</MenuItem>
              <MenuItem value="Support">Support</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl fullWidth>
            <InputLabel>Role</InputLabel>
            <Select defaultValue={mode === 'edit' ? 'Administrator' : ''} label="Role">
              <MenuItem value="Administrator">Administrator</MenuItem>
              <MenuItem value="Sales Manager">Sales Manager</MenuItem>
              <MenuItem value="Technical Expert">Technical Expert</MenuItem>
              <MenuItem value="Agronomist">Agronomist</MenuItem>
              <MenuItem value="Customer Support">Customer Support</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select defaultValue={mode === 'edit' ? 'Active' : 'Active'} label="Status">
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="On leave">On leave</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField fullWidth label="Address" multiline minRows={3} defaultValue={mode === 'edit' ? '12 Green Valley Road, Bengaluru' : ''} />
        </Grid>
      </Grid>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="flex-end">
        <Button variant="outlined">Cancel</Button>
        <Button variant="contained">{mode === 'edit' ? 'Save Changes' : 'Create Employee'}</Button>
      </Stack>
    </Box>
  )
}

export default EmployeeForm
