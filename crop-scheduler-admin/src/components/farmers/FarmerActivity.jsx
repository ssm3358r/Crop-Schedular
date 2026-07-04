import {
  Agriculture,
  Article,
  Inventory2,
  PersonAdd,
  VideoLibrary,
  WbSunny,
} from '@mui/icons-material'
import { Box, Typography } from '@mui/material'

const activityConfig = {
  registered: { Icon: PersonAdd, color: '#2E7D32', bg: 'rgba(46, 125, 50, 0.12)' },
  farm: { Icon: Agriculture, color: '#388E3C', bg: 'rgba(102, 187, 106, 0.16)' },
  video: { Icon: VideoLibrary, color: '#1D4ED8', bg: 'rgba(59, 130, 246, 0.12)' },
  product: { Icon: Inventory2, color: '#B45309', bg: 'rgba(245, 158, 11, 0.14)' },
  post: { Icon: Article, color: '#7C3AED', bg: 'rgba(124, 58, 237, 0.12)' },
  advisory: { Icon: WbSunny, color: '#0891B2', bg: 'rgba(8, 145, 178, 0.12)' },
}

function FarmerActivity({ items = [] }) {
  if (!items.length) {
    return (
      <Typography variant="body2" color="text.secondary">
        No activity recorded yet.
      </Typography>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      {items.map((item, index) => {
        const config = activityConfig[item.type] ?? activityConfig.registered
        const { Icon } = config
        const isLast = index === items.length - 1

        return (
          <Box
            key={`${item.type}-${item.date}-${index}`}
            sx={{
              display: 'flex',
              gap: { xs: 1.5, sm: 2 },
              position: 'relative',
              pb: isLast ? 0 : { xs: 2, sm: 2.5 },
            }}
          >
            {!isLast ? (
              <Box
                sx={{
                  position: 'absolute',
                  left: { xs: 17, sm: 21 },
                  top: { xs: 40, sm: 44 },
                  bottom: 0,
                  width: 2,
                  background: 'linear-gradient(180deg, rgba(46, 125, 50, 0.28) 0%, rgba(15, 23, 42, 0.08) 100%)',
                  borderRadius: 999,
                }}
              />
            ) : null}

            <Box
              sx={{
                width: { xs: 36, sm: 44 },
                height: { xs: 36, sm: 44 },
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
                borderRadius: '50%',
                bgcolor: config.bg,
                color: config.color,
                zIndex: 1,
              }}
            >
              <Icon sx={{ fontSize: { xs: 18, sm: 20 } }} />
            </Box>

            <Box
              sx={{
                flexGrow: 1,
                minWidth: 0,
                p: { xs: 1.5, sm: 2 },
                borderRadius: 2.5,
                border: '1px solid rgba(15, 23, 42, 0.06)',
                bgcolor: 'background.paper',
                transition: (theme) => theme.transitions.create(['border-color', 'box-shadow', 'transform']),
                '&:hover': {
                  transform: { xs: 'none', sm: 'translateX(4px)' },
                  borderColor: 'rgba(46, 125, 50, 0.2)',
                  boxShadow: { xs: 'none', sm: '0 8px 20px rgba(15, 23, 42, 0.08)' },
                },
              }}
            >
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {item.date}
              </Typography>
              <Typography variant="body2" fontWeight={600} sx={{ mt: 0.25 }}>
                {item.description}
              </Typography>
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

export default FarmerActivity
