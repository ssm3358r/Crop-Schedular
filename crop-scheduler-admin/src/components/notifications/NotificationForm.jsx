import { Close, SendRounded } from '@mui/icons-material'
import { Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, Grid, IconButton, InputLabel, MenuItem, Select, Stack, TextField, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { notificationAudienceOptions, notificationCategories, notificationPriorities } from '@/data/notificationsData.js'

const initialDraft = {
  title: '',
  message: '',
  category: 'General Information',
  audience: 'All Farmers',
  priority: 'Medium',
  type: 'Instant',
}

function NotificationForm({ open, onClose, onCreate, onViewHistory }) {
  const [draft, setDraft] = useState(initialDraft)
  const characterCount = useMemo(() => draft.message.length, [draft.message])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!draft.title.trim() || !draft.message.trim()) return
    onCreate?.({ ...draft, title: draft.title.trim(), message: draft.message.trim() })
    setDraft(initialDraft)
  }

  const handleClose = () => {
    setDraft(initialDraft)
    onClose?.()
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
        <Box>
          <Typography variant="h6">Compose Notification</Typography>
          <Typography variant="body2" color="text.secondary">
            Send updates to farmers, groups, or districts.
          </Typography>
        </Box>
        <IconButton onClick={handleClose} size="small" aria-label="Close composer">
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Notification title"
                value={draft.title}
                onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={draft.category}
                  label="Category"
                  onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}
                >
                  {notificationCategories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Audience</InputLabel>
                <Select
                  value={draft.audience}
                  label="Audience"
                  onChange={(event) => setDraft((current) => ({ ...current, audience: event.target.value }))}
                >
                  {notificationAudienceOptions.map((audience) => (
                    <MenuItem key={audience} value={audience}>
                      {audience}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={draft.priority}
                  label="Priority"
                  onChange={(event) => setDraft((current) => ({ ...current, priority: event.target.value }))}
                >
                  {notificationPriorities.map((priority) => (
                    <MenuItem key={priority} value={priority}>
                      {priority}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControl fullWidth>
                <InputLabel>Delivery Type</InputLabel>
                <Select
                  value={draft.type}
                  label="Delivery Type"
                  onChange={(event) => setDraft((current) => ({ ...current, type: event.target.value }))}
                >
                  <MenuItem value="Instant">Instant</MenuItem>
                  <MenuItem value="Scheduled">Scheduled</MenuItem>
                  <MenuItem value="Draft">Draft</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Message"
                multiline
                minRows={5}
                value={draft.message}
                onChange={(event) => setDraft((current) => ({ ...current, message: event.target.value }))}
                required
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Chip label={draft.priority} color={draft.priority === 'Critical' ? 'error' : 'default'} size="small" />
                  <Chip label={draft.category} size="small" variant="outlined" />
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  {characterCount} characters
                </Typography>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button variant="outlined" onClick={onViewHistory}>
          View History
        </Button>
        <Button variant="contained" startIcon={<SendRounded />} onClick={handleSubmit}>
          Send Notification
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default NotificationForm
