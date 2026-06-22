const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function getImageUrl(filename) {
  if (!filename) return 'https://placehold.co/800x450/e2e8f0/64748b?text=No+Image'
  const name = filename.replace(/^uploads[/\\]/, '')
  return `${API_URL}/uploads/${name}`
}

export function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getApiError(error) {
  const message = error?.response?.data?.message
  if (Array.isArray(message)) {
    return message.map((e) => e.msg).join(', ')
  }
  return message || error?.message || 'Something went wrong'
}
