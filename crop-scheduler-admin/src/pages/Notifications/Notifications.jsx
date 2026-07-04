import { AddCircleOutline } from '@mui/icons-material'
import { Box, Button, Grid, Stack } from '@mui/material'
import { useMemo, useState } from 'react'
import EmptyNotifications from '@/components/notifications/EmptyNotifications.jsx'
import NotificationFilters from '@/components/notifications/NotificationFilters.jsx'
import NotificationForm from '@/components/notifications/NotificationForm.jsx'
import NotificationStats from '@/components/notifications/NotificationStats.jsx'
import NotificationTable from '@/components/notifications/NotificationTable.jsx'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import { notificationData, notificationStats } from '@/data/notificationsData.js'

function Notifications() {
  const [activeView, setActiveView] = useState('history')
  const [showComposer, setShowComposer] = useState(false)
  const [notifications, setNotifications] = useState(notificationData)
  const [filters, setFilters] = useState({ search: '', category: '', status: '', priority: '' })

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const searchText = filters.search.toLowerCase()
      const matchesSearch =
        !searchText ||
        item.title.toLowerCase().includes(searchText) ||
        item.category.toLowerCase().includes(searchText) ||
        item.audience.toLowerCase().includes(searchText)
      const matchesCategory = !filters.category || item.category === filters.category
      const matchesStatus = !filters.status || item.status === filters.status
      const matchesPriority = !filters.priority || item.priority === filters.priority
      return matchesSearch && matchesCategory && matchesStatus && matchesPriority
    })
  }, [filters, notifications])

  const handleCreate = (draft) => {
    setNotifications((current) => [
      {
        id: Date.now(),
        ...draft,
        sentDate: 'Just now',
        status: 'Sent',
      },
      ...current,
    ])
    setShowComposer(false)
    setActiveView('history')
  }

  const handleDelete = (id) => {
    setNotifications((current) => current.filter((item) => item.id !== id))
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Notification Center"
        subtitle="Create and manage farmer notifications."
        breadcrumbs={[{ label: 'Home', path: '/dashboard' }, { label: 'Notifications' }]}
        actions={
          <Button variant="contained" startIcon={<AddCircleOutline />} onClick={() => setShowComposer(true)}>
            Send Notification
          </Button>
        }
      />

      <NotificationStats stats={notificationStats} />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <SectionCard title="Notification History" subtitle="Recent announcements and farmer alerts">
            <Stack spacing={2}>
              <NotificationFilters filters={filters} onChange={setFilters} />
              {filteredNotifications.length ? (
                <NotificationTable notifications={filteredNotifications} onDelete={handleDelete} />
              ) : (
                <EmptyNotifications onCreate={() => setShowComposer(true)} />
              )}
            </Stack>
          </SectionCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <NotificationForm
            open={showComposer}
            onClose={() => setShowComposer(false)}
            onCreate={handleCreate}
            onViewHistory={() => {
              setShowComposer(false)
              setActiveView('history')
            }}
          />
        </Grid>
      </Grid>

      {!showComposer ? (
        <SectionCard title="Templates" subtitle="Reusable notification formats for faster communication">
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' } }}>
            {['Weather Alert', 'Crop Advisory', 'Product Launch', 'Government Scheme', 'Training', 'Festival Greeting'].map((template) => (
              <Box
                key={template}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  bgcolor: 'background.paper',
                  transition: (theme) => theme.transitions.create(['box-shadow', 'transform']),
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 12px 24px rgba(15, 23, 42, 0.08)',
                  },
                }}
              >
                <Box sx={{ fontWeight: 700, mb: 0.75 }}>{template}</Box>
                <Box sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>Ready to use for campaigns and alerts.</Box>
              </Box>
            ))}
          </Box>
        </SectionCard>
      ) : null}
    </Box>
  )
}

export default Notifications
