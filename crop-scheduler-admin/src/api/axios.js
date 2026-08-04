import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  // Keep auth transport in one place so services stay small and predictable.
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const isUnauthorized = error.response?.status === 401
    const isRefreshRequest = originalRequest?.url?.includes('/auth/token/refresh/')

    if (!isUnauthorized || originalRequest?._retry || isRefreshRequest) {
      return Promise.reject(error)
    }

    const refresh = localStorage.getItem('refreshToken')

    if (!refresh) {
      localStorage.removeItem('token')
      localStorage.removeItem('adminUser')
      window.location.assign('/login')
      return Promise.reject(error)
    }

    originalRequest._retry = true

    try {
      const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/auth/token/refresh/`, { refresh })
      localStorage.setItem('token', data.access)
      originalRequest.headers.Authorization = `Bearer ${data.access}`
      return apiClient(originalRequest)
    } catch (refreshError) {
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      localStorage.removeItem('adminUser')
      window.location.assign('/login')
      return Promise.reject(refreshError)
    }
  }
)

export default apiClient
