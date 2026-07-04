import { Box, FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material'

function EmployeeFilters({ filters, onChange }) {
  return (
    <Box sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 3, border: '1px solid rgba(15, 23, 42, 0.08)', bgcolor: 'background.paper' }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            size="small"
            label="Search"
            value={filters.search}
            onChange={(event) => onChange({ ...filters, search: event.target.value })}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Department</InputLabel>
            <Select value={filters.department} label="Department" onChange={(event) => onChange({ ...filters, department: event.target.value })}>
              <MenuItem value="">All</MenuItem>
              <MenuItem value="Administration">Administration</MenuItem>
              <MenuItem value="Sales">Sales</MenuItem>
              <MenuItem value="Technical">Technical</MenuItem>
              <MenuItem value="Agronomy">Agronomy</MenuItem>
              <MenuItem value="Support">Support</MenuItem>
              <MenuItem value="Marketing">Marketing</MenuItem>
              <MenuItem value="Training">Training</MenuItem>
              <MenuItem value="Field Operations">Field Operations</MenuItem>
              <MenuItem value="Operations">Operations</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Role</InputLabel>
            <Select value={filters.role} label="Role" onChange={(event) => onChange({ ...filters, role: event.target.value })}>
              <MenuItem value="">All</MenuItem>
              <MenuItem value="Administrator">Administrator</MenuItem>
              <MenuItem value="Sales Manager">Sales Manager</MenuItem>
              <MenuItem value="Technical Expert">Technical Expert</MenuItem>
              <MenuItem value="Agronomist">Agronomist</MenuItem>
              <MenuItem value="Customer Support">Customer Support</MenuItem>
              <MenuItem value="Marketing Executive">Marketing Executive</MenuItem>
              <MenuItem value="Training Officer">Training Officer</MenuItem>
              <MenuItem value="Field Officer">Field Officer</MenuItem>
              <MenuItem value="Operations Manager">Operations Manager</MenuItem>
              <MenuItem value="Regional Manager">Regional Manager</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Status</InputLabel>
            <Select value={filters.status} label="Status" onChange={(event) => onChange({ ...filters, status: event.target.value })}>
              <MenuItem value="">All</MenuItem>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="On leave">On leave</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  )
}

export default EmployeeFilters
