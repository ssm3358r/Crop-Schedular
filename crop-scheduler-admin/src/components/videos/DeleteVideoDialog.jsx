import ConfirmationDialog from '@/components/ui/ConfirmationDialog.jsx'

function DeleteVideoDialog({ open, video, loading = false, onClose, onConfirm }) {
  return (
    <ConfirmationDialog
      open={open}
      title="Delete Video"
      description={
        video
          ? `Are you sure you want to delete "${video.title}"? This action cannot be undone.`
          : 'Are you sure you want to delete this video?'
      }
      confirmText={loading ? 'Deleting...' : 'Delete'}
      cancelText="Cancel"
      confirmColor="error"
      loading={loading}
      onClose={onClose}
      onConfirm={onConfirm}
    />
  )
}

export default DeleteVideoDialog
