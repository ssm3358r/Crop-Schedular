import ConfirmationDialog from '@/components/ui/ConfirmationDialog.jsx'

function DeleteVideoDialog({ open, video, onClose, onConfirm }) {
  return (
    <ConfirmationDialog
      open={open}
      title="Delete Video"
      description={
        video
          ? `Are you sure you want to delete "${video.title}"? This action cannot be undone.`
          : 'Are you sure you want to delete this video?'
      }
      confirmText="Delete"
      cancelText="Cancel"
      confirmColor="error"
      onClose={onClose}
      onConfirm={onConfirm}
    />
  )
}

export default DeleteVideoDialog
