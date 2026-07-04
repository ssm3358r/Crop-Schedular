import { useState } from 'react'
import { Add, Category, Inventory2, ToggleOff, ToggleOn } from '@mui/icons-material'
import { Box, Button, Grid } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import PageHeader from '@/components/ui/PageHeader.jsx'
import SectionCard from '@/components/ui/SectionCard.jsx'
import StatCard from '@/components/ui/StatCard.jsx'
import DeleteProductDialog from '@/components/products/DeleteProductDialog.jsx'
import EmptyProducts from '@/components/products/EmptyProducts.jsx'
import ProductDetailsDialog from '@/components/products/ProductDetailsDialog.jsx'
import ProductFilters from '@/components/products/ProductFilters.jsx'
import ProductTable from '@/components/products/ProductTable.jsx'
import { productStats, products } from '@/data/productsData.js'

const statIcons = {
  total: <Inventory2 fontSize="large" />,
  active: <ToggleOn fontSize="large" />,
  inactive: <ToggleOff fontSize="large" />,
  categories: <Category fontSize="large" />,
}

function ProductList() {
  const navigate = useNavigate()
  const [previewProduct, setPreviewProduct] = useState(null)
  const [deleteProduct, setDeleteProduct] = useState(null)
  const showEmpty = false

  const handleDeleteConfirm = () => {
    if (deleteProduct) {
      toast.info(`"${deleteProduct.name}" delete action is UI-only for now.`)
      setDeleteProduct(null)
    }
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      <PageHeader
        title="Product Management"
        subtitle="Manage all FPS products."
        breadcrumbs={[
          { label: 'Home', path: '/dashboard' },
          { label: 'Products' },
        ]}
        actions={
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate('/products/add')}
            sx={{ alignSelf: { xs: 'stretch', sm: 'auto' } }}
          >
            Add Product
          </Button>
        }
      />

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {productStats.map((stat) => (
          <Grid key={stat.id} size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              icon={statIcons[stat.id]}
              title={stat.title}
              value={stat.value}
              percentage={stat.percentage}
              trend={stat.trend}
            />
          </Grid>
        ))}
      </Grid>

      <ProductFilters />

      <SectionCard title="All Products" subtitle={`${products.length} products in catalog`} noPadding>
        {showEmpty ? (
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <EmptyProducts />
          </Box>
        ) : (
          <ProductTable
            products={products}
            onView={setPreviewProduct}
            onEdit={(product) => navigate(`/products/edit/${product.id}`)}
            onDelete={setDeleteProduct}
          />
        )}
      </SectionCard>

      <ProductDetailsDialog
        open={Boolean(previewProduct)}
        product={previewProduct}
        onClose={() => setPreviewProduct(null)}
      />

      <DeleteProductDialog
        open={Boolean(deleteProduct)}
        product={deleteProduct}
        onClose={() => setDeleteProduct(null)}
        onConfirm={handleDeleteConfirm}
      />
    </Box>
  )
}

export default ProductList
