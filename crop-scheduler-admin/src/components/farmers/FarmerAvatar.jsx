import { Avatar } from '@mui/material'
import { getFarmerInitials } from '@/data/farmersData.js'

function FarmerAvatar({ farmer, size = 'table' }) {
  const dimensions = size === 'large' ? { width: 120, height: 120, fontSize: 40 } : { width: 40, height: 40, fontSize: 14 }

  return (
    <Avatar
      sx={{
        width: dimensions.width,
        height: dimensions.height,
        fontSize: dimensions.fontSize,
        fontWeight: 700,
        bgcolor: farmer.avatarColor ?? 'primary.main',
        flexShrink: 0,
      }}
    >
      {getFarmerInitials(farmer.name)}
    </Avatar>
  )
}

export default FarmerAvatar
