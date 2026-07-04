import { FilterListOff, RestartAlt } from '@mui/icons-material'
import { Box, Button, FormControl, Grid, InputLabel, MenuItem, Select, Stack, TextField } from '@mui/material'
import { notificationCategories, notificationPriorities } from '@/data/notificationsData.js'

function NotificationFilters({ filters, onChange }) {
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
        <Grid size={{ xs: 12, sm: 6, md: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Category</InputLabel>
            <Select value={filters.category} label="Category" onChange={(event) => onChange({ ...filters, category: event.target.value })}>
              <MenuItem value="">All</MenuItem>
              {notificationCategories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Status</InputLabel>
            <Select value={filters.status} label="Status" onChange={(event) => onChange({ ...filters, status: event.target.value })}>
              <MenuItem value="">All</MenuItem>
              <MenuItem value="Sent">Sent</MenuItem>
              <MenuItem value="Scheduled">Scheduled</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Priority</InputLabel>
            <Select value={filters.priority} label="Priority" onChange={(event) => onChange({ ...filters, priority: event.target.value })}>
              <MenuItem value="">All</MenuItem>
              {notificationPriorities.map((priority) => (
                <MenuItem key={priority} value={priority}>
                  {priority}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2 }}>
          <Stack direction="row" justifyContent={{ xs: 'flex-start', md: 'flex-end' }}>
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<RestartAlt />}
              onClick={() => onChange({ search: '', category: '', status: '', priority: '' })}
            >
              Reset Filters
            </Button>
          </Stack>
        </Grid>
      </Grid>
      <Box sx={{ display: { xs: 'flex', sm: 'none' }, alignItems: 'center', gap: 1, mt: 1.5, color: 'text.secondary' }}>
        <FilterListOff sx={{ fontSize: 18 }} />
        <Box component="span" sx={{ fontSize: '0.75rem' }}>
          Filters update the notification history instantly.
        </Box>
      </Box>
    </Box>
  )
}

export default NotificationFilters
