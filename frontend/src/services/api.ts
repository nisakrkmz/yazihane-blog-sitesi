
import axios from 'axios'

const API_URL =
  (import.meta as any).env?.VITE_API_URL ||
  (import.meta as any).env?.REACT_APP_API_URL ||
  '/api'

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

let csrfToken = ''

export const setCsrfToken = (token: string) => {
  csrfToken = token
  api.defaults.headers.common['X-CSRF-Token'] = token
}

export const fetchCsrfToken = async () => {
  try {
    const { data } = await api.get('/csrf-token')
    setCsrfToken(data.csrfToken)
  } catch (error) {
    console.warn('Failed to fetch CSRF token', error)
  }
}

api.interceptors.request.use(async (config) => {
  const method = (config.method || 'get').toLowerCase()
  if (!['get', 'head', 'options'].includes(method) && !csrfToken) {
    await fetchCsrfToken()
  }
  return config
})

// Token handling is now done via httpOnly cookies
// api.interceptors.request.use((config) => { ... }) removed

export const extractApiError = (error: unknown): string => {
  if (typeof error === 'string') return error
  if (error && typeof error === 'object') {
    const anyErr = error as any
    return (
      anyErr?.response?.data?.message ||
      anyErr?.message ||
      'Beklenmeyen bir hata oluştu'
    )
  }
  return 'Beklenmeyen bir hata oluştu'
}

export default api
