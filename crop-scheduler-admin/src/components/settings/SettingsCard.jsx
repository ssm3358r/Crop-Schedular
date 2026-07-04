import { Box, Card, CardContent, Typography } from '@mui/material'

function SettingsCard({ title, subtitle, children }) {
  return (
    <Card sx={{ height: '100%', transition: (theme) => theme.transitions.create(['box-shadow', 'transform'], { duration: theme.transitions.duration.short }), '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 16px 36px rgba(15, 23, 42, 0.08)' } }}>
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Box sx={{ mb: 2.5 }}>
          <Typography variant="h6" fontWeight={700}>{title}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{subtitle}</Typography>
        </Box>
        {children}
      </CardContent>
    </Card>
  )
}

export default SettingsCard
