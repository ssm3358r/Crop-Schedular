import {
  ArrowBack,
  CalendarMonth,
  Campaign,
  Grass,
  Language,
  LocationOn,
  Phone,
  SquareFoot,
} from '@mui/icons-material'
import { Box, Button, Chip, Divider, Grid, Stack, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import CropCard from '@/components/farmers/CropCard.jsx'
import FarmerAvatar from '@/components/farmers/FarmerAvatar.jsx'
import RecentVideos from '@/components/farmers/RecentVideos.jsx'
import RecommendedProducts from '@/components/farmers/RecommendedProducts.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'
import { getFarmerById } from '@/data/farmersData.js'

function DetailItem({ icon, label, value }) {
  return (
    <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
      <Box sx={{ color: 'primary.main', mt: 0.2 }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          {label}
        </Typography>
        <Typography variant="body2" fontWeight={700} color="text.primary">
          {value}
        </Typography>
      </Box>
    </Box>
  )
}

const activityIcons = {
  registered: <Campaign fontSize="small" />,
  farm: <Grass fontSize="small" />,
  video: <Campaign fontSize="small" />,
  product: <Campaign fontSize="small" />,
  post: <Campaign fontSize="small" />,
  advisory: <Campaign fontSize="small" />,
}

function FarmerProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const farmer = getFarmerById(id)

  if (!farmer) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <PageHeader
          title="Farmer Profile"
          subtitle="The selected farmer could not be found."
          breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Farmers', path: '/farmers' }, { label: 'Profile' }]}
        />
        <SectionCard title="No farmer found" subtitle="Please return to the list and select a farmer.">
          <Button variant="contained" startIcon={<ArrowBack />} onClick={() => navigate('/farmers')}>
            Back to Farmers
          </Button>
        </SectionCard>
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Farmer Profile"
        subtitle={`${farmer.name} • ${farmer.village}, ${farmer.district}`}
        breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Farmers', path: '/farmers' }, { label: 'Profile' }]}
        actions={
          <Button variant="outlined" startIcon={<ArrowBack />} onClick={() => navigate('/farmers')}>
            Back to Farmers
          </Button>
        }
      />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 4 }}>
          <SectionCard title="Profile Overview" subtitle="Core farmer information and farm details">
            <Stack spacing={2.5}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                <FarmerAvatar farmer={farmer} size="large" />
                <Box>
                  <Typography variant="h5" fontWeight={700}>
                    {farmer.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                    {farmer.village}, {farmer.taluka}
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    <StatusChip status={farmer.status} />
                  </Box>
                </Box>
              </Box>

              <Divider />

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<Phone fontSize="small" />} label="Phone" value={farmer.phone} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<LocationOn fontSize="small" />} label="Village" value={farmer.village} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<LocationOn fontSize="small" />} label="Taluka" value={farmer.taluka} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<LocationOn fontSize="small" />} label="District" value={farmer.district} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<LocationOn fontSize="small" />} label="State" value={farmer.state} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<SquareFoot fontSize="small" />} label="Farm Size" value={farmer.farmSize} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<Language fontSize="small" />} label="Preferred Language" value={farmer.preferredLanguage} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<CalendarMonth fontSize="small" />} label="Registration Date" value={farmer.registrationDate} />
                </Grid>
              </Grid>

              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip label={farmer.primaryCrop} color="primary" variant="outlined" />
                <Chip label={farmer.district} variant="outlined" />
              </Box>
            </Stack>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <SectionCard title="Crop Information" subtitle="Current crop details and stage tracking">
            <Grid container spacing={2}>
              {(farmer.crops ?? []).map((crop) => (
                <Grid key={`${crop.name}-${crop.area}`} size={{ xs: 12, md: 6 }}>
                  <CropCard crop={crop} />
                </Grid>
              ))}
            </Grid>
          </SectionCard>
        </Grid>
      </Grid>

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <SectionCard title="Recent Activity" subtitle="Timeline of recent farmer engagement">
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {(farmer.activity ?? []).map((item, index) => (
                <Box key={`${item.type}-${item.date}-${index}`} sx={{ display: 'flex', gap: 1.5 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', pt: 0.5 }}>
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        bgcolor: 'primary.main',
                        boxShadow: '0 0 0 4px rgba(46, 125, 50, 0.12)',
                      }}
                    />
                    {index < (farmer.activity ?? []).length - 1 ? (
                      <Box
                        sx={{
                          flex: 1,
                          width: 2,
                          mt: 0.75,
                          bgcolor: 'linear-gradient(180deg, rgba(46, 125, 50, 0.28) 0%, rgba(15, 23, 42, 0.08) 100%)',
                        }}
                      />
                    ) : null}
                  </Box>

                  <Box
                    sx={{
                      flex: 1,
                      p: 1.5,
                      borderRadius: 2,
                      border: '1px solid rgba(15, 23, 42, 0.08)',
                      bgcolor: 'rgba(46, 125, 50, 0.03)',
                    }}
                  >
                    <Typography variant="caption" color="text.secondary" fontWeight={700}>
                      {item.date}
                    </Typography>
                    <Typography variant="body2" fontWeight={700} color="text.primary" sx={{ mt: 0.25 }}>
                      {item.description}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <RecentVideos videos={farmer.recentVideos ?? []} />
        </Grid>
      </Grid>

      <SectionCard title="Recommended Products" subtitle="Hand-picked suggestions for this farmer">
        <RecommendedProducts products={farmer.recommendedProducts ?? []} />
      </SectionCard>
    </Box>
  )
}

export default FarmerProfile
