import { Box, Checkbox, Chip, FormControlLabel, Grid, Stack, Typography } from '@mui/material'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'

const roles = [
  { name: 'Administrator', permissions: ['Dashboard', 'Videos', 'Posts', 'Products', 'Farmers', 'Notifications', 'Analytics', 'Settings', 'Roles'], color: 'primary' },
  { name: 'Employee', permissions: ['Dashboard', 'Videos', 'Posts'], color: 'default' },
  { name: 'Manager', permissions: ['Dashboard', 'Farmers', 'Notifications', 'Analytics'], color: 'secondary' },
  { name: 'Support', permissions: ['Dashboard', 'Notifications', 'Farmers'], color: 'default' },
  { name: 'Agronomist', permissions: ['Dashboard', 'Farmers', 'Posts', 'Products'], color: 'default' },
]

const modules = ['Dashboard', 'Videos', 'Posts', 'Products', 'Farmers', 'Notifications', 'Analytics', 'Settings', 'Roles']
const permissionColumns = ['View', 'Create', 'Edit', 'Delete']

function RolesPermissions() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader title="Roles & Permissions" subtitle="Visualize role access and module permissions." breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Employees', path: '/employees' }, { label: 'Roles' }]} />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {roles.map((role) => (
          <Grid key={role.name} size={{ xs: 12, md: 6, xl: 4 }}>
            <SectionCard title={role.name} subtitle="Granular access overview">
              <Stack spacing={1}>
                {role.permissions.map((permission) => (
                  <Box key={permission} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1.25, borderRadius: 2, bgcolor: 'rgba(46,125,50,0.06)' }}>
                    <Typography fontWeight={600}>{permission}</Typography>
                    <Chip label="Granted" color={role.color === 'primary' ? 'primary' : 'default'} size="small" />
                  </Box>
                ))}
              </Stack>
            </SectionCard>
          </Grid>
        ))}
      </Grid>

      <SectionCard title="Permission Matrix" subtitle="Dummy permission matrix for UI planning">
        <Box sx={{ overflowX: 'auto' }}>
          <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '12px 8px', color: '#64748b' }}>Module</th>
                {permissionColumns.map((column) => (
                  <th key={column} style={{ textAlign: 'center', padding: '12px 8px', color: '#64748b' }}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modules.map((module) => (
                <tr key={module}>
                  <td style={{ padding: '10px 8px', fontWeight: 600 }}>{module}</td>
                  {permissionColumns.map((column) => (
                    <td key={`${module}-${column}`} style={{ textAlign: 'center', padding: '10px 8px' }}>
                      <Checkbox defaultChecked={column !== 'Delete' || module !== 'Settings'} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Box>
        </Box>
      </SectionCard>
    </Box>
  )
}

export default RolesPermissions
