import { CloudUpload, ImageOutlined } from '@mui/icons-material'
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
import { Controller, useForm } from 'react-hook-form'
import SectionCard from '@/components/ui/SectionCard.jsx'
import UploadProgress from '@/components/videos/UploadProgress.jsx'
import { videoCategories, videoLanguages, videoStatuses } from '@/data/videosData.js'

const cropOptions = ['Cotton', 'Rice', 'Wheat', 'Vegetables', 'Multi-crop', 'General']

const defaultValues = {
  title: '',
  description: '',
  category: '',
  language: '',
  relatedCrop: '',
  product: '',
  status: 'Draft',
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

function VideoForm({ initialData, submitLabel = 'Upload', onCancel, showProgress = false }) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { ...defaultValues, ...initialData },
  })

  const onSubmit = () => {
    // UI only — API integration will be added in a later phase.
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            <SectionCard title="Video Information" subtitle="Basic details about the video">
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Video Title"
                    {...register('title', { required: 'Video title is required' })}
                    error={Boolean(errors.title)}
                    helperText={errors.title?.message}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Description"
                    {...register('description', { required: 'Description is required' })}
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
                          {videoCategories.map((category) => (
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
                    name="language"
                    control={control}
                    rules={{ required: 'Language is required' }}
                    render={({ field }) => (
                      <FormControl fullWidth error={Boolean(errors.language)}>
                        <InputLabel>Language</InputLabel>
                        <Select {...field} label="Language">
                          {videoLanguages.map((language) => (
                            <MenuItem key={language} value={language}>
                              {language}
                            </MenuItem>
                          ))}
                        </Select>
                        {errors.language ? <FormHelperText>{errors.language.message}</FormHelperText> : null}
                      </FormControl>
                    )}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Controller
                    name="relatedCrop"
                    control={control}
                    render={({ field }) => (
                      <FormControl fullWidth>
                        <InputLabel>Related Crop</InputLabel>
                        <Select {...field} label="Related Crop">
                          {cropOptions.map((crop) => (
                            <MenuItem key={crop} value={crop}>
                              {crop}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    )}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Optional Product"
                    placeholder="Link a related product"
                    {...register('product')}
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
                          {videoStatuses
                            .filter((status) => status !== 'Archived')
                            .map((status) => (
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

            <SectionCard title="Media Upload" subtitle="Thumbnail and video file placeholders">
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <UploadPlaceholder
                    icon={<ImageOutlined sx={{ fontSize: 36 }} />}
                    title="Thumbnail Upload"
                    subtitle="PNG, JPG up to 5MB"
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <UploadPlaceholder
                    icon={<CloudUpload sx={{ fontSize: 36 }} />}
                    title="Video Upload"
                    subtitle="MP4, MOV up to 500MB"
                  />
                </Grid>
              </Grid>
            </SectionCard>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            {showProgress ? <UploadProgress status="uploading" progress={65} /> : null}

            <SectionCard title="Actions">
              <Stack spacing={1.5}>
                <Button type="submit" variant="contained" size="large" fullWidth startIcon={<CloudUpload />}>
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

export default VideoForm
