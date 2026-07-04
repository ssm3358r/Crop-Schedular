import { BarChartOutlined, ShowChartOutlined } from '@mui/icons-material'
import { Box, Grid, Typography } from '@mui/material'

const placeholderIcons = [ShowChartOutlined, BarChartOutlined]

function AnalyticsPlaceholder({ items }) {
  return (
    <Grid container spacing={{ xs: 1.5, sm: 2 }}>
      {items.map((item, index) => {
        const Icon = placeholderIcons[index % placeholderIcons.length]

        return (
          <Grid key={item.id} size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                p: { xs: 2, sm: 2.5 },
                borderRadius: 3,
                border: '1px solid rgba(15, 23, 42, 0.08)',
                bgcolor: 'background.paper',
                height: '100%',
                transition: (theme) => theme.transitions.create('box-shadow'),
                '&:hover': {
                  boxShadow: { xs: 'none', sm: '0 12px 28px rgba(15, 23, 42, 0.08)' },
                },
              }}
            >
              <Typography fontWeight={700} color="text.primary" sx={{ fontSize: { xs: '0.95rem', sm: '1rem' } }}>
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                {item.description}
              </Typography>

              <Box
                sx={{
                  mt: 2,
                  height: { xs: 120, sm: 140 },
                  borderRadius: 2.5,
                  border: '2px dashed rgba(46, 125, 50, 0.2)',
                  bgcolor: 'rgba(46, 125, 50, 0.04)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: 1,
                  color: 'primary.main',
                }}
              >
                <Icon sx={{ fontSize: 36, opacity: 0.5 }} />
                <Typography variant="body2" fontWeight={600} color="text.secondary">
                  Charts will be integrated later.
                </Typography>
              </Box>
            </Box>
          </Grid>
        )
      })}
    </Grid>
  )
}

export default AnalyticsPlaceholder
