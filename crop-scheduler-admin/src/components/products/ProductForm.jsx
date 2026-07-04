import { Collections, ImageOutlined, Save } from '@mui/icons-material'
import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { Controller, useForm, useWatch } from 'react-hook-form'
import SectionCard from '@/components/ui/SectionCard.jsx'
import ProductPreview from '@/components/products/ProductPreview.jsx'
import { productCategories, productCrops, productStatuses } from '@/data/productsData.js'

const defaultValues = {
  name: '',
  shortDescription: '',
  description: '',
  category: '',
  crop: '',
  mrp: '',
  packSize: '',
  benefits: '',
  usageInstructions: '',
  safetyPrecautions: '',
  status: 'Active',
}

function UploadPlaceholder({ icon, title, subtitle }) {
  return (
    <Box
      sx={{
        p: 3,
        borderRadius: 3,
        border: '2px dashed rgba(46, 125, 50, 0.25)',
        bgcolor: 'rgba(46, 125, 50, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        color: 'primary.main',
        transition: (theme) => theme.transitions.create(['border-color', 'background-color']),
        '&:hover': {
          borderColor: 'primary.main',
          bgcolor: 'rgba(46, 125, 50, 0.08)',
        },
      }}
    >
      {icon}
      <Typography fontWeight={700} color="text.primary" sx={{ mt: 1.5 }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        {subtitle}
      </Typography>
      <Button variant="outlined" size="small" sx={{ mt: 2 }} disabled>
        Choose File
      </Button>
    </Box>
  )
}

function ProductForm({ initialData, submitLabel = 'Save Product', onCancel }) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { ...defaultValues, ...initialData },
  })

  const watched = useWatch({ control })

  const previewProduct = {
    name: watched.name || 'Product Name',
    shortDescription: watched.shortDescription || 'Short description will appear here.',
    description: watched.description || '',
    category: watched.category || '',
    crop: watched.crop || '',
    mrp: Number(watched.mrp) || 0,
    packSize: watched.packSize || '',
    status: watched.status || 'Active',
    benefits: watched.benefits ? watched.benefits.split('\n').filter(Boolean) : [],
    imageColor: initialData?.imageColor ?? 'rgba(46, 125, 50, 0.1)',
  }

  const onSubmit = () => {
    // UI only — API integration will be added in a later phase.
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            <SectionCard title="Basic Information" subtitle="Product name and descriptions">
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Product Name"
                    {...register('name', { required: 'Product name is required' })}
                    error={Boolean(errors.name)}
                    helperText={errors.name?.message}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Short Description"
                    {...register('shortDescription', { required: 'Short description is required' })}
                    error={Boolean(errors.shortDescription)}
                    helperText={errors.shortDescription?.message}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Full Description"
                    {...register('description', { required: 'Full description is required' })}
                    error={Boolean(errors.description)}
                    helperText={errors.description?.message}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Controller
                    name="category"
                    control={control}
                    rules={{ required: 'Category is required' }}
                    render={({ field }) => (
                      <FormControl fullWidth error={Boolean(errors.category)}>
                        <InputLabel>Category</InputLabel>
                        <Select {...field} label="Category">
                          {productCategories.map((category) => (
                            <MenuItem key={category} value={category}>
                              {category}
                            </MenuItem>
                          ))}
                        </Select>
                        {errors.category ? <FormHelperText>{errors.category.message}</FormHelperText> : null}
                      </FormControl>
                    )}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Controller
                    name="crop"
                    control={control}
                    rules={{ required: 'Crop is required' }}
                    render={({ field }) => (
                      <FormControl fullWidth error={Boolean(errors.crop)}>
                        <InputLabel>Crop</InputLabel>
                        <Select {...field} label="Crop">
                          {productCrops.map((crop) => (
                            <MenuItem key={crop} value={crop}>
                              {crop}
                            </MenuItem>
                          ))}
                        </Select>
                        {errors.crop ? <FormHelperText>{errors.crop.message}</FormHelperText> : null}
                      </FormControl>
                    )}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="MRP (₹)"
                    type="number"
                    {...register('mrp', { required: 'MRP is required', min: { value: 1, message: 'MRP must be positive' } })}
                    error={Boolean(errors.mrp)}
                    helperText={errors.mrp?.message}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Pack Size"
                    placeholder="e.g. 1 kg, 500 ml"
                    {...register('packSize', { required: 'Pack size is required' })}
                    error={Boolean(errors.packSize)}
                    helperText={errors.packSize?.message}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <FormControl fullWidth>
                        <InputLabel>Status</InputLabel>
                        <Select {...field} label="Status">
                          {productStatuses.map((status) => (
                            <MenuItem key={status} value={status}>
                              {status}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    )}
                  />
                </Grid>
              </Grid>
            </SectionCard>

            <SectionCard title="Product Details" subtitle="Benefits, usage, and safety information">
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Benefits"
                    placeholder="One benefit per line"
                    {...register('benefits')}
                    helperText="Enter one benefit per line"
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Usage Instructions"
                    {...register('usageInstructions')}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Safety Precautions"
                    {...register('safetyPrecautions')}
                  />
                </Grid>
              </Grid>
            </SectionCard>

            <SectionCard title="Media Upload" subtitle="Image and gallery placeholders — no upload yet">
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <UploadPlaceholder
                    icon={<ImageOutlined sx={{ fontSize: 36 }} />}
                    title="Image Upload"
                    subtitle="PNG, JPG up to 5MB"
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <UploadPlaceholder
                    icon={<Collections sx={{ fontSize: 36 }} />}
                    title="Gallery Upload"
                    subtitle="Up to 5 images"
                  />
                </Grid>
              </Grid>
            </SectionCard>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            <SectionCard title="Farmer App Preview">
              <ProductPreview product={previewProduct} />
            </SectionCard>

            <SectionCard title="Actions">
              <Stack spacing={1.5}>
                <Button type="submit" variant="contained" size="large" fullWidth startIcon={<Save />}>
                  {submitLabel}
                </Button>
                <Button variant="outlined" color="inherit" size="large" fullWidth onClick={onCancel}>
                  Cancel
                </Button>
              </Stack>
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ProductForm
