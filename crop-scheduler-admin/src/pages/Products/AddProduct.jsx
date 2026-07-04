import { Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import PageHeader from '@/components/ui/PageHeader.jsx'
import ProductForm from '@/components/products/ProductForm.jsx'

function AddProduct() {
  const navigate = useNavigate()

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Add Product"
        subtitle="Add a new product to the FPS catalog."
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Products', path: '/products' },
          { label: 'Add' },
        ]}
      />

      <ProductForm submitLabel="Save Product" onCancel={() => navigate('/products')} />
    </Box>
  )
}

export default AddProduct
