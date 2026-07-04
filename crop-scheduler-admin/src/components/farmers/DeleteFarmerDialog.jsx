import ConfirmationDialog from '@/components/ui/ConfirmationDialog.jsx'

function DeleteFarmerDialog({ open, farmer, onClose, onConfirm }) {
  return (
    <ConfirmationDialog
      open={open}
      title="Delete Farmer"
      description="Are you sure you want to remove this farmer?"
      confirmText="Delete"
      cancelText="Cancel"
      confirmColor="error"
      onClose={onClose}
      onConfirm={onConfirm}
    />
  )
}

export default DeleteFarmerDialog
