import { ImageOutlined, Publish } from '@mui/icons-material'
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
import PostPreview from '@/components/posts/PostPreview.jsx'
import { postCategories, postLanguages, postStatuses } from '@/data/postsData.js'

const defaultValues = {
  title: '',
  description: '',
  category: '',
  language: '',
  status: 'Draft',
}

function ImageUploadPlaceholder() {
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
      <ImageOutlined sx={{ fontSize: 36 }} />
      <Typography fontWeight={700} color="text.primary" sx={{ mt: 1.5 }}>
        Featured Image
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        PNG, JPG up to 5MB
      </Typography>
      <Button variant="outlined" size="small" sx={{ mt: 2 }} disabled>
        Choose File
      </Button>
    </Box>
  )
}

function PostForm({ initialData, submitLabel = 'Publish', onCancel }) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { ...defaultValues, ...initialData },
  })

  const watched = useWatch({ control })

  const previewPost = {
    title: watched.title || 'Your post title will appear here',
    description: watched.description || 'Your post description will appear here for farmers to read.',
    category: watched.category || '',
    language: watched.language || '',
    status: watched.status || 'Draft',
    likes: initialData?.likes ?? 0,
    comments: initialData?.comments ?? 0,
    imageColor: initialData?.imageColor ?? 'rgba(46, 125, 50, 0.1)',
    createdDate: initialData?.createdDate ?? 'Just now',
  }

  const onSubmit = () => {
    // UI only — API integration will be added in a later phase.
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Grid container spacing={{ xs: 2, sm: 3 }}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            <SectionCard title="Post Content" subtitle="Write content for farmer awareness">
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Post Title"
                    placeholder="e.g. 🌱 Cotton Sowing Tips for Monsoon"
                    {...register('title', { required: 'Post title is required' })}
                    error={Boolean(errors.title)}
                    helperText={errors.title?.message}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={5}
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
                          {postCategories.map((category) => (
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
                          {postLanguages.map((language) => (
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
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <FormControl fullWidth>
                        <InputLabel>Publish Status</InputLabel>
                        <Select {...field} label="Publish Status">
                          {postStatuses.map((status) => (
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

            <SectionCard title="Featured Image" subtitle="Upload placeholder — no file upload yet">
              <ImageUploadPlaceholder />
            </SectionCard>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <Stack spacing={{ xs: 2, sm: 3 }}>
            <SectionCard title="Farmer App Preview" subtitle="See how your post will appear">
              <PostPreview post={previewPost} />
            </SectionCard>

            <SectionCard title="Actions">
              <Stack spacing={1.5}>
                <Button type="submit" variant="contained" size="large" fullWidth startIcon={<Publish />}>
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

export default PostForm
