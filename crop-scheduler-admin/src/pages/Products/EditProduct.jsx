import { Box } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import PageHeader from '@/components/ui/PageHeader.jsx'
import ProductForm from '@/components/products/ProductForm.jsx'
import { getProductById } from '@/data/productsData.js'

function EditProduct() {
  const navigate = useNavigate()
  const { id } = useParams()
  const product = getProductById(id)

  if (!product) {
    return (
      <Box sx={{ py: 4, textAlign: 'center', color: 'text.secondary' }}>
        Product not found.
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Edit Product"
        subtitle={`Editing "${product.name}"`}
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Products', path: '/products' },
          { label: 'Edit' },
        ]}
      />

      <ProductForm
        initialData={{
          name: product.name,
          shortDescription: product.shortDescription,
          description: product.description,
          category: product.category,
          crop: product.crop,
          mrp: product.mrp,
          packSize: product.packSize,
          benefits: product.benefits.join('\n'),
          usageInstructions: product.usageInstructions,
          safetyPrecautions: product.safetyPrecautions,
          status: product.status,
          imageColor: product.imageColor,
        }}
        submitLabel="Save Changes"
        onCancel={() => navigate('/products')}
      />
    </Box>
  )
}

export default EditProduct
