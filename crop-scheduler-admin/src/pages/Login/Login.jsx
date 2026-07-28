import { LockOutlined } from '@mui/icons-material'
import { Avatar, Box, Button, Card, CardContent, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import apiClient from '@/api/axios.js'

function Login() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      username: '',
      password: '',
    },
  })

  if (token) {
    return <Navigate to="/dashboard" replace />
  }

  const onSubmit = async (formData) => {
    try {
      const { data } = await apiClient.post('/auth/admin/login/', {
        username: formData.username,
        password: formData.password,
      })

      localStorage.setItem('token', data.access)
      localStorage.setItem('refreshToken', data.refresh)
      localStorage.setItem('adminUser', JSON.stringify(data.user))

      toast.success(`Welcome back${data.user?.first_name ? `, ${data.user.first_name}` : ''}!`)
      navigate('/dashboard')
    } catch (error) {
      const message =
        error.response?.data?.non_field_errors?.[0] ||
        error.response?.data?.detail ||
        (error.request
          ? 'Backend is not reachable. Check that Django is running and restart it after the CORS update.'
          : 'Unable to sign in with those credentials.')

      setError('root', {
        type: 'server',
        message,
      })
      toast.error(message)
    }
  }

  return (
    <Card>
      <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
          <Avatar sx={{ bgcolor: 'primary.main', mb: 2 }}>
            <LockOutlined />
          </Avatar>
          <Typography variant="h4" fontWeight={700}>
            FPS Admin
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Sign in to continue
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            fullWidth
            label="Username"
            margin="normal"
            autoComplete="username"
            {...register('username', {
              required: 'Username is required',
            })}
            error={Boolean(errors.username)}
            helperText={errors.username?.message}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            autoComplete="current-password"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
            error={Boolean(errors.password)}
            helperText={errors.password?.message}
          />

          {errors.root?.message ? (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {errors.root.message}
            </Typography>
          ) : null}

          <Button fullWidth type="submit" variant="contained" size="large" sx={{ mt: 3 }} disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Login'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}

export default Login
