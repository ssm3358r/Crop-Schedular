import { Search } from '@mui/icons-material'
import { InputAdornment, TextField } from '@mui/material'

function SearchBar({ value, onChange, placeholder = 'Search', maxWidth = 320, sx }) {
  return (
    <TextField
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      size="small"
      fullWidth
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <Search fontSize="small" />
            </InputAdornment>
          ),
        },
      }}
      sx={{
        maxWidth,
        '& .MuiOutlinedInput-root': {
          bgcolor: 'background.paper',
          borderRadius: 3,
        },
        ...sx,
      }}
    />
  )
}

export default SearchBar
