import { LocalOfferOutlined, VisibilityOutlined } from '@mui/icons-material'
import { Box, Card, CardContent, Chip, Grid, Stack, Typography } from '@mui/material'
import SectionCard from '@/components/ui/SectionCard.jsx'

const productCards = [
  { name: 'Organic Compost', views: '9.4K', recommendations: '183', popularity: '92%', image: '🌿' },
  { name: 'Drip Kit', views: '8.2K', recommendations: '156', popularity: '88%', image: '💧' },
  { name: 'Seed Pack', views: '7.6K', recommendations: '138', popularity: '81%', image: '🌾' },
]

function TopProducts() {
  return (
    <SectionCard title="Top Products" subtitle="Most viewed and recommended items">
      <Grid container spacing={2}>
        {productCards.map((item) => (
          <Grid key={item.name} size={{ xs: 12 }}>
            <Card variant="outlined" sx={{ height: '100%', borderRadius: 3, transition: 'transform 180ms ease, box-shadow 180ms ease', '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 12px 24px rgba(15,23,42,0.08)' } }}>
              <CardContent>
                <Stack direction="row" spacing={1.75} alignItems="center">
                  <Box sx={{ width: 56, height: 56, borderRadius: 3, bgcolor: 'rgba(46,125,50,0.1)', display: 'grid', placeItems: 'center', fontSize: 24 }}>
                    {item.image}
                  </Box>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography fontWeight={700}>{item.name}</Typography>
                    <Stack direction="row" spacing={1.25} sx={{ mt: 0.75 }}>
                      <Chip size="small" color="primary" variant="outlined" label={`${item.views} views`} />
                      <Chip size="small" variant="outlined" label={`${item.recommendations} recs`} />
                    </Stack>
                  </Box>
                </Stack>
                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'text.secondary' }}>
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <VisibilityOutlined fontSize="small" />
                    <Box>Popularity</Box>
                  </Stack>
                  <Typography fontWeight={700} color="primary.main">
                    {item.popularity}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </SectionCard>
  )
}

export default TopProducts
