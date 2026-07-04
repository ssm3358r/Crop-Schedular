import { Box, Chip, Grid, Stack, Typography } from '@mui/material'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'

const profile = {
  name: 'Aarav Sharma',
  role: 'Administrator',
  department: 'Administration',
  email: 'aarav@fps.agri',
  phone: '+91 98765 12345',
  address: '12 Green Valley Road, Bengaluru',
  status: 'Active',
  lastLogin: '2 hours ago',
  regions: ['North', 'Central'],
  crops: ['Cotton', 'Wheat'],
}

function EmployeeProfile() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader title="Employee Profile" subtitle="Detailed overview of staff profile and assignments." breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Employees', path: '/employees' }, { label: 'Profile' }]} />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 4 }}>
          <SectionCard title="Profile Overview" subtitle="Current role and contact information">
            <Stack spacing={2} alignItems="center">
              <Box sx={{ width: 96, height: 96, borderRadius: '50%', bgcolor: 'primary.main', color: 'white', display: 'grid', placeItems: 'center', fontSize: '2rem', fontWeight: 700 }}>
                AS
              </Box>
              <Box textAlign="center">
                <Typography variant="h6" fontWeight={700}>{profile.name}</Typography>
                <Typography color="text.secondary">{profile.role}</Typography>
              </Box>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip label={profile.department} color="primary" variant="outlined" />
                <Chip label={profile.status} color="success" />
              </Stack>
              <Box sx={{ width: '100%', borderTop: '1px solid rgba(15,23,42,0.08)', pt: 2 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Personal Information</Typography>
                <Stack spacing={1}>
                  <Typography variant="body2"><strong>Email:</strong> {profile.email}</Typography>
                  <Typography variant="body2"><strong>Phone:</strong> {profile.phone}</Typography>
                  <Typography variant="body2"><strong>Address:</strong> {profile.address}</Typography>
                  <Typography variant="body2"><strong>Last Login:</strong> {profile.lastLogin}</Typography>
                </Stack>
              </Box>
            </Stack>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            <SectionCard title="Assignments" subtitle="Regions and crops managed">
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ p: 2, borderRadius: 3, border: '1px solid rgba(15,23,42,0.08)', bgcolor: 'background.paper' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Assigned Regions</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      {profile.regions.map((region) => <Chip key={region} label={region} />)}
                    </Stack>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ p: 2, borderRadius: 3, border: '1px solid rgba(15,23,42,0.08)', bgcolor: 'background.paper' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Assigned Crops</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      {profile.crops.map((crop) => <Chip key={crop} label={crop} color="primary" variant="outlined" />)}
                    </Stack>
                  </Box>
                </Grid>
              </Grid>
            </SectionCard>

            <SectionCard title="Activity Timeline" subtitle="Recent engagement and updates">
              <Stack spacing={1.5}>
                {['Approved 3 attendance requests', 'Updated regional training schedule', 'Reviewed 12 farmer reports'].map((item) => (
                  <Box key={item} sx={{ p: 2, borderRadius: 2, border: '1px solid rgba(15,23,42,0.08)', bgcolor: 'background.paper' }}>
                    {item}
                  </Box>
                ))}
              </Stack>
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  )
}

export default EmployeeProfile
