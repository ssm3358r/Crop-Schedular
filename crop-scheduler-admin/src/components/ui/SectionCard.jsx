import { Box, Card, CardContent, Typography } from '@mui/material'

function SectionCard({ title, subtitle, action, children, contentSx, noPadding = false }) {
  return (
    <Card
      sx={{
        height: '100%',
        transition: (theme) => theme.transitions.create('box-shadow'),
        '&:hover': {
          boxShadow: '0 16px 36px rgba(15, 23, 42, 0.1)',
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 3 }, '&:last-child': { pb: noPadding ? 0 : { xs: 2, sm: 3 } } }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: { xs: 'stretch', sm: 'flex-start' },
            justifyContent: 'space-between',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: { xs: 1.5, sm: 2 },
            mb: { xs: 2, sm: 2.5 },
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
              {title}
            </Typography>
            {subtitle ? (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {subtitle}
              </Typography>
            ) : null}
          </Box>
          {action ? <Box sx={{ alignSelf: { xs: 'flex-start', sm: 'center' }, flexShrink: 0 }}>{action}</Box> : null}
        </Box>
        <Box sx={{ ...(noPadding ? { mx: { xs: -2, sm: -3 } } : {}), ...contentSx }}>{children}</Box>
      </CardContent>
    </Card>
  )
}

export default SectionCard
