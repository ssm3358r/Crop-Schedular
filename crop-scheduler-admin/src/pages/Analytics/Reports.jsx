import { Download, FileDownloadDone, InsertDriveFile } from '@mui/icons-material'
import { Box, Chip, IconButton, Stack } from '@mui/material'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import DataTable from '@/components/ui/DataTable.jsx'

const recentReports = [
  { id: 1, name: 'Farmer Engagement Summary', generatedDate: '2026-07-03', format: 'PDF', status: 'Ready' },
  { id: 2, name: 'Video Performance Report', generatedDate: '2026-07-02', format: 'Excel', status: 'Ready' },
  { id: 3, name: 'Regional Growth Report', generatedDate: '2026-07-01', format: 'CSV', status: 'Processing' },
  { id: 4, name: 'Product Recommendation Report', generatedDate: '2026-06-30', format: 'PDF', status: 'Ready' },
]

function Reports() {
  const columns = [
    {
      id: 'name',
      label: 'Report Name',
      render: (row) => (
        <Stack direction="row" spacing={1.25} alignItems="center">
          <InsertDriveFile color="primary" />
          <Box sx={{ fontWeight: 700 }}>{row.name}</Box>
        </Stack>
      ),
    },
    {
      id: 'generatedDate',
      label: 'Generated Date',
      render: (row) => <Box>{row.generatedDate}</Box>,
    },
    {
      id: 'format',
      label: 'Format',
      render: (row) => <Chip label={row.format} size="small" variant="outlined" />,
    },
    {
      id: 'status',
      label: 'Status',
      render: (row) => <Chip label={row.status} size="small" color={row.status === 'Ready' ? 'success' : 'default'} />,
    },
    {
      id: 'action',
      label: 'Download',
      render: () => (
        <IconButton color="primary" aria-label="Download report">
          <Download />
        </IconButton>
      ),
    },
  ]

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Reports"
        subtitle="Download generated analytics summaries for your teams."
        breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Analytics', path: '/analytics' }, { label: 'Reports' }]}
      />

      <SectionCard title="Recent Reports" subtitle="Prepared for offline review and sharing">
        <DataTable columns={columns} rows={recentReports} minWidth={900} />
      </SectionCard>

      <SectionCard title="Quick Access" subtitle="Instant summaries for daily operations">
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          {['Weekly Summary', 'Regional Insights', 'Campaign Metrics'].map((item) => (
            <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1.25, borderRadius: 999, bgcolor: 'rgba(46,125,50,0.08)', color: 'primary.main' }}>
              <FileDownloadDone fontSize="small" />
              <Box sx={{ fontWeight: 600 }}>{item}</Box>
            </Box>
          ))}
        </Stack>
      </SectionCard>
    </Box>
  )
}

export default Reports
