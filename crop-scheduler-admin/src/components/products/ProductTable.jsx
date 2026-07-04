import {
  DeleteOutline,
  EditOutlined,
  VisibilityOutlined,
} from '@mui/icons-material'
import { IconButton, Stack, Tooltip, Typography } from '@mui/material'
import DataTable from '@/components/ui/DataTable.jsx'
import StatusChip from '@/components/ui/StatusChip.jsx'
import ProductImage from '@/components/products/ProductImage.jsx'
import { formatPrice } from '@/data/productsData.js'

function ProductTable({ products, onView, onEdit, onDelete }) {
  const columns = [
    {
      id: 'image',
      label: 'Image',
      render: (row) => <ProductImage product={row} />,
    },
    {
      id: 'name',
      label: 'Product Name',
      render: (row) => (
        <Typography
          fontWeight={600}
          color="text.primary"
          sx={{
            minWidth: { xs: 140, sm: 180 },
            maxWidth: { xs: 180, sm: 260 },
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {row.name}
        </Typography>
      ),
    },
    {
      id: 'category',
      label: 'Category',
      hideBelow: 'md',
      render: (row) => (
        <Typography variant="body2" fontWeight={500} color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
          {row.category}
        </Typography>
      ),
    },
    {
      id: 'crop',
      label: 'Crop',
      hideBelow: 'sm',
      render: (row) => (
        <Typography variant="body2" fontWeight={500}>
          {row.crop}
        </Typography>
      ),
    },
    {
      id: 'mrp',
      label: 'MRP',
      render: (row) => (
        <Typography variant="body2" fontWeight={700} color="primary.main" sx={{ whiteSpace: 'nowrap' }}>
          {formatPrice(row.mrp)}
        </Typography>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: (row) => <StatusChip status={row.status} />,
    },
    {
      id: 'stock',
      label: 'Stock',
      hideBelow: 'sm',
      render: (row) => (
        <Typography variant="body2" fontWeight={600}>
          {row.stock}
        </Typography>
      ),
    },
    {
      id: 'createdDate',
      label: 'Created Date',
      hideBelow: 'lg',
      render: (row) => (
        <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
          {row.createdDate}
        </Typography>
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      render: (row) => (
        <Stack direction="row" spacing={0.25}>
          <Tooltip title="View">
            <IconButton size="small" aria-label={`View ${row.name}`} onClick={() => onView?.(row)}>
              <VisibilityOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" aria-label={`Edit ${row.name}`} onClick={() => onEdit?.(row)}>
              <EditOutlined fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              aria-label={`Delete ${row.name}`}
              color="error"
              onClick={() => onDelete?.(row)}
            >
              <DeleteOutline fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ]

  return (
    <DataTable
      columns={columns}
      rows={products}
      minWidth={1000}
      emptyTitle="No products found"
      emptyDescription="Add your first product to the FPS catalog."
    />
  )
}

export default ProductTable
