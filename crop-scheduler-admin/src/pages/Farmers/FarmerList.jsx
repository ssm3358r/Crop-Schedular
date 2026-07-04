import { useState } from 'react'
import { FileDownload, PersonAdd } from '@mui/icons-material'
import { Box, Button, Stack } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import DeleteFarmerDialog from '@/components/farmers/DeleteFarmerDialog.jsx'
import EmptyFarmers from '@/components/farmers/EmptyFarmers.jsx'
import FarmerFilters from '@/components/farmers/FarmerFilters.jsx'
import FarmerStats from '@/components/farmers/FarmerStats.jsx'
import FarmerTable from '@/components/farmers/FarmerTable.jsx'
import FarmerDetails from '@/pages/Farmers/FarmerDetails.jsx'
import { farmers } from '@/data/farmersData.js'

function FarmerList() {
  const navigate = useNavigate()
  const [detailsFarmer, setDetailsFarmer] = useState(null)
  const [deleteFarmer, setDeleteFarmer] = useState(null)
  const showEmpty = false

  const handleDeleteConfirm = () => {
    if (deleteFarmer) {
      toast.info(`"${deleteFarmer.name}" remove action is UI-only for now.`)
      setDeleteFarmer(null)
    }
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Farmer Management"
        subtitle="Manage registered farmers."
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Farmers' },
        ]}
        actions={
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<FileDownload />}
              onClick={() => toast.info('Export will be available in a later phase.')}
              sx={{ alignSelf: { xs: 'stretch', sm: 'auto' } }}
            >
              Export
            </Button>
            <Button
              variant="contained"
              startIcon={<PersonAdd />}
              disabled
              sx={{ alignSelf: { xs: 'stretch', sm: 'auto' } }}
            >
              Add Farmer
            </Button>
          </Stack>
        }
      />

      <FarmerStats />

      <FarmerFilters />

      <SectionCard title="All Farmers" subtitle={`${farmers.length} farmers registered`} noPadding>
        {showEmpty ? (
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <EmptyFarmers onRefresh={() => toast.info('Refresh will connect to API in a later phase.')} />
          </Box>
        ) : (
          <FarmerTable
            farmers={farmers}
            onView={setDetailsFarmer}
            onEdit={(farmer) => toast.info(`Editing "${farmer.name}" will be available in a later phase.`)}
            onDelete={setDeleteFarmer}
          />
        )}
      </SectionCard>

      <FarmerDetails
        open={Boolean(detailsFarmer)}
        farmer={detailsFarmer}
        onClose={() => setDetailsFarmer(null)}
        onViewProfile={(farmer) => {
          setDetailsFarmer(null)
          navigate(`/farmers/${farmer.id}`)
        }}
      />

      <DeleteFarmerDialog
        open={Boolean(deleteFarmer)}
        farmer={deleteFarmer}
        onClose={() => setDeleteFarmer(null)}
        onConfirm={handleDeleteConfirm}
      />
    </Box>
  )
}

export default FarmerList
