import { Box, Grid } from '@mui/material'
import CompanyInfoForm from '@/components/settings/CompanyInfoForm.jsx'
import LogoUploader from '@/components/settings/LogoUploader.jsx'
import PasswordForm from '@/components/settings/PasswordForm.jsx'
import PermissionCard from '@/components/settings/PermissionCard.jsx'
import SettingsCard from '@/components/settings/SettingsCard.jsx'
import ThemeSelector from '@/components/settings/ThemeSelector.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'

const sections = [
  { title: 'Company Profile', subtitle: 'Update business identity and contact details', component: <CompanyInfoForm /> },
  { title: 'Security', subtitle: 'Manage password and access controls', component: <PasswordForm /> },
  { title: 'Branding', subtitle: 'Customize visual identity', component: <><LogoUploader /><ThemeSelector /></> },
  { title: 'Application Settings', subtitle: 'Configure preferences and availability', component: <PermissionCard /> },
]

function Settings() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader title="Settings" subtitle="Configure company profile and application preferences." breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Settings' }]} />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {sections.map((section) => (
          <Grid key={section.title} size={{ xs: 12, lg: 6 }}>
            <SettingsCard title={section.title} subtitle={section.subtitle}>
              {section.component}
            </SettingsCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default Settings
