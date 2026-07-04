import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material'

function DeleteEmployeeDialog({ open, onClose, employeeName = 'this employee' }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Delete Employee</DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to remove {employeeName}? This action cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button color="error" variant="contained" onClick={onClose}>
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default DeleteEmployeeDialog
