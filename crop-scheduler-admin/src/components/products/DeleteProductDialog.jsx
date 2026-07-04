import ConfirmationDialog from '@/components/ui/ConfirmationDialog.jsx'

function DeleteProductDialog({ open, product, onClose, onConfirm }) {
  return (
    <ConfirmationDialog
      open={open}
      title="Delete Product"
      description="Are you sure you want to delete this product?"
      confirmText="Delete"
      cancelText="Cancel"
      confirmColor="error"
      onClose={onClose}
      onConfirm={onConfirm}
    />
  )
}

export default DeleteProductDialog
