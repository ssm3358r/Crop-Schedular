import { FilterListOff, RestartAlt } from '@mui/icons-material'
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
import { videoCategories, videoLanguages, videoStatuses } from '@/data/videosData.js'

const sortOptions = ['Newest First', 'Oldest First', 'Most Views', 'Title A-Z']

const selectSx = {
  bgcolor: 'background.paper',
  borderRadius: 3,
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(15, 23, 42, 0.12)',
  },
}

function VideoFilters() {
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
          <SearchBar placeholder="Search videos..." maxWidth="100%" />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Category</InputLabel>
            <Select label="Category" defaultValue="" sx={selectSx}>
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
            <Select label="Status" defaultValue="" sx={selectSx}>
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
            <Select label="Language" defaultValue="" sx={selectSx}>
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
            <Select label="Sort" defaultValue="Newest First" sx={selectSx}>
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
            >
              Reset
            </Button>
          </Stack>
        </Grid>
      </Grid>

      <Box sx={{ display: { xs: 'flex', sm: 'none' }, alignItems: 'center', gap: 1, mt: 1.5, color: 'text.secondary' }}>
        <FilterListOff sx={{ fontSize: 18 }} />
        <Box component="span" sx={{ fontSize: '0.75rem' }}>
          Filters are visual only for now
        </Box>
      </Box>
    </Box>
  )
}

export default VideoFilters
