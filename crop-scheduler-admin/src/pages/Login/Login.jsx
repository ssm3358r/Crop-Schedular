import { LockOutlined } from '@mui/icons-material'
import { Avatar, Box, Button, Card, CardContent, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Login() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  if (token) {
    return <Navigate to="/dashboard" replace />
  }

  const onSubmit = () => {
    localStorage.setItem('token', 'demo-admin-token')
    toast.success('Welcome back, Admin!')
    navigate('/dashboard')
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
            label="Email"
            margin="normal"
            autoComplete="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: 'Enter a valid email',
              },
            })}
            error={Boolean(errors.email)}
            helperText={errors.email?.message}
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

          <Button fullWidth type="submit" variant="contained" size="large" sx={{ mt: 3 }}>
            Login
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}

export default Login
