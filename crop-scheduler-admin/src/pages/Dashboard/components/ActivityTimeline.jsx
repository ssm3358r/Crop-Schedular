import {
  AccessTime,
  Article,
  Inventory2,
  People,
  VideoLibrary,
} from '@mui/icons-material'
import { Box, Chip, Typography } from '@mui/material'
import EmptyState from '@/components/ui/EmptyState.jsx'

const activityConfig = {
  video: {
    Icon: VideoLibrary,
    label: 'Video',
    bg: 'rgba(46, 125, 50, 0.12)',
    color: '#2E7D32',
    border: 'rgba(46, 125, 50, 0.24)',
  },
  product: {
    Icon: Inventory2,
    label: 'Product',
    bg: 'rgba(102, 187, 106, 0.16)',
    color: '#388E3C',
    border: 'rgba(102, 187, 106, 0.28)',
  },
  farmer: {
    Icon: People,
    label: 'Farmer',
    bg: 'rgba(59, 130, 246, 0.12)',
    color: '#1D4ED8',
    border: 'rgba(59, 130, 246, 0.24)',
  },
  post: {
    Icon: Article,
    label: 'Post',
    bg: 'rgba(245, 158, 11, 0.14)',
    color: '#B45309',
    border: 'rgba(245, 158, 11, 0.28)',
  },
}

function TimelineItem({ item, isFirst, isLast }) {
  const config = activityConfig[item.type] ?? activityConfig.video
  const { Icon, label, bg, color, border } = config

  return (
    <Box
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
            top: { xs: 40, sm: 48 },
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
          bgcolor: bg,
          color,
          border: `2px solid ${border}`,
          boxShadow: isFirst ? '0 8px 20px rgba(46, 125, 50, 0.18)' : 'none',
          zIndex: 1,
          transition: (theme) => theme.transitions.create(['transform', 'box-shadow']),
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
          bgcolor: isFirst ? 'rgba(46, 125, 50, 0.04)' : 'background.paper',
          transition: (theme) =>
            theme.transitions.create(['border-color', 'box-shadow', 'transform'], {
              duration: theme.transitions.duration.short,
            }),
          '&:hover': {
            transform: { xs: 'none', sm: 'translateX(4px)' },
            borderColor: 'rgba(46, 125, 50, 0.2)',
            boxShadow: { xs: 'none', sm: '0 10px 24px rgba(15, 23, 42, 0.08)' },
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 1,
            flexWrap: 'wrap',
          }}
        >
          <Typography fontWeight={700} color="text.primary" sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}>
            {item.title}
          </Typography>
          <Chip
            label={label}
            size="small"
            sx={{
              height: 24,
              fontWeight: 700,
              bgcolor: bg,
              color,
              borderRadius: 999,
            }}
          />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          {item.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 1.25, flexWrap: 'wrap' }}>
          <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary" fontWeight={600}>
            {item.time}
          </Typography>
          {item.actor ? (
            <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              · {item.actor}
            </Typography>
          ) : null}
        </Box>
      </Box>
    </Box>
  )
}

function ActivityTimeline({ items = [] }) {
  if (!items.length) {
    return (
      <EmptyState
        title="No recent activity"
        description="Platform events such as uploads, registrations, and posts will show up here."
      />
    )
  }

  return (
    <Box
      component="ul"
      sx={{
        listStyle: 'none',
        m: 0,
        p: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
      aria-label="Activity timeline"
    >
      {items.map((item, index) => (
        <Box component="li" key={item.id}>
          <TimelineItem item={item} isFirst={index === 0} isLast={index === items.length - 1} />
        </Box>
      ))}
    </Box>
  )
}

export default ActivityTimeline
