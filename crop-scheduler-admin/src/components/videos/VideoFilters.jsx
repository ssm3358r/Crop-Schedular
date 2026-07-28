import { RestartAlt } from '@mui/icons-material'
import {
  Box,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
} from '@mui/material'
import SearchBar from '@/components/ui/SearchBar.jsx'
import { sortOptions, videoCategories, videoLanguages, videoStatuses } from '@/data/videosData.js'

const selectSx = {
  bgcolor: 'background.paper',
  borderRadius: 3,
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(15, 23, 42, 0.12)',
  },
}

function VideoFilters({ filters, onFiltersChange, onReset }) {
  const handleFieldChange = (field) => (event) => {
    onFiltersChange(field, event.target.value)
  }

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: 3,
        border: '1px solid rgba(15, 23, 42, 0.08)',
        bgcolor: 'background.paper',
      }}
    >
      <Grid container spacing={2} alignItems="center">
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <SearchBar
            value={filters.search}
            onChange={handleFieldChange('search')}
            placeholder="Search videos..."
            maxWidth="100%"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Category</InputLabel>
            <Select label="Category" value={filters.category} onChange={handleFieldChange('category')} sx={selectSx}>
              <MenuItem value="">All Categories</MenuItem>
              {videoCategories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Status</InputLabel>
            <Select label="Status" value={filters.status} onChange={handleFieldChange('status')} sx={selectSx}>
              <MenuItem value="">All Statuses</MenuItem>
              {videoStatuses.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Language</InputLabel>
            <Select label="Language" value={filters.language} onChange={handleFieldChange('language')} sx={selectSx}>
              <MenuItem value="">All Languages</MenuItem>
              {videoLanguages.map((language) => (
                <MenuItem key={language} value={language}>
                  {language}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Sort</InputLabel>
            <Select label="Sort" value={filters.sort} onChange={handleFieldChange('sort')} sx={selectSx}>
              {sortOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, lg: 1 }}>
          <Stack direction="row" justifyContent={{ xs: 'flex-start', lg: 'flex-end' }}>
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<RestartAlt />}
              sx={{ whiteSpace: 'nowrap' }}
              onClick={onReset}
            >
              Reset
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  )
}

export default VideoFilters
