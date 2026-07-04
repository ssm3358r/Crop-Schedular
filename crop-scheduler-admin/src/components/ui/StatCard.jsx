import { TrendingDown, TrendingUp } from '@mui/icons-material'
import { Box, Card, CardContent, Typography } from '@mui/material'

function StatCard({ icon, title, value, count, percentage, trend = 'up' }) {
  const isPositive = trend === 'up'
  const TrendIcon = isPositive ? TrendingUp : TrendingDown

  return (
    <Card
      sx={{
        height: '100%',
        transition: (theme) =>
          theme.transitions.create(['box-shadow', 'transform'], {
            duration: theme.transitions.duration.short,
          }),
        '&:hover': {
          transform: { xs: 'none', sm: 'translateY(-4px)' },
          boxShadow: { xs: '0 10px 30px rgba(15, 23, 42, 0.08)', sm: '0 16px 36px rgba(15, 23, 42, 0.12)' },
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
          <Box
            sx={{
              width: { xs: 44, sm: 52 },
              height: { xs: 44, sm: 52 },
              display: 'grid',
              placeItems: 'center',
              borderRadius: 3,
              bgcolor: 'rgba(46, 125, 50, 0.1)',
              color: 'primary.main',
              '& svg': { fontSize: { xs: 28, sm: 35 } },
            }}
          >
            {icon}
          </Box>

          {percentage ? (
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.5,
                px: 1,
                py: 0.5,
                borderRadius: 999,
                bgcolor: isPositive ? 'rgba(102, 187, 106, 0.14)' : 'rgba(239, 68, 68, 0.12)',
                color: isPositive ? 'primary.main' : 'error.main',
              }}
            >
              <TrendIcon sx={{ fontSize: 16 }} />
              <Typography variant="caption" fontWeight={700}>
                {percentage}
              </Typography>
            </Box>
          ) : null}
        </Box>

        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary" fontWeight={600}>
            {title}
          </Typography>
          <Typography variant="h4" fontWeight={700} color="text.primary" sx={{ mt: 0.5, fontSize: { xs: '1.5rem', sm: '2rem' } }}>
            {value ?? count}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}

export default StatCard
