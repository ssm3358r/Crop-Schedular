import ConfirmationDialog from '@/components/ui/ConfirmationDialog.jsx'

function DeletePostDialog({ open, post, onClose, onConfirm }) {
  return (
    <ConfirmationDialog
      open={open}
      title="Delete Post"
      description="Are you sure you want to delete this post?"
      confirmText="Delete"
      cancelText="Cancel"
      confirmColor="error"
      onClose={onClose}
      onConfirm={onConfirm}
    />
  )
}

export default DeletePostDialog
