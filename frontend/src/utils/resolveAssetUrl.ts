const API_URL =
  (import.meta as any).env?.VITE_API_URL ||
  (import.meta as any).env?.REACT_APP_API_URL ||
  '/api'

const getUploadsBase = () => {
  if (typeof API_URL !== 'string') return ''
  if (API_URL.startsWith('http://') || API_URL.startsWith('https://')) {
    return API_URL.replace(/\/api\/?$/, '')
  }
  if (API_URL.startsWith('/api')) return ''
  return ''
}

export const resolveImageUrl = (value?: string | null) => {
  if (!value) return ''
  if (value.startsWith('http://') || value.startsWith('https://') || value.startsWith('data:')) {
    return value
  }

  const uploadsBase = getUploadsBase()
  if (value.startsWith('/uploads/')) {
    return uploadsBase ? `${uploadsBase}${value}` : value
  }
  if (value.startsWith('uploads/')) {
    const path = `/${value}`
    return uploadsBase ? `${uploadsBase}${path}` : path
  }
  if (value.startsWith('/')) return value

  const fallback = `/uploads/${value}`
  return uploadsBase ? `${uploadsBase}${fallback}` : fallback
}
