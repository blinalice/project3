import axios from 'axios'

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:1452'

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 6000,
})

export function getBackendImageUrl(imageLink: string | undefined): string | null {
  if (!imageLink) return null

  if (imageLink.startsWith('http')) {
    return imageLink
  }

  const normalized = imageLink.replace(/^\/image\//, '').replace(/^\//, '')

  if (/\.(png|jpe?g|webp|gif|svg)$/i.test(normalized)) {
    return `${API_URL}/image/${normalized}`
  }

  return `${API_URL}/image/${normalized}.jpg`
}
