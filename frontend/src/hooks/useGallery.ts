import { useCallback, useState } from 'react'
import { galleryService, type GalleryPayload, type Album, type AlbumPayload } from '../services/gallery'
import type { GalleryImage } from '../types'

export const useGallery = () => {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [albums, setAlbums] = useState<Album[]>([])
  const [loading, setLoading] = useState(false)

  const fetchImages = useCallback(async () => {
    setLoading(true)
    try {
      const data = await galleryService.list()
      setImages(data)
    } catch (error) {
      console.warn('Gorsel galerisi alinmadi.', error)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchAlbums = useCallback(async (isAdmin = false) => {
    setLoading(true)
    try {
      const data = isAdmin
        ? await galleryService.listAllAlbums()
        : await galleryService.listPublicAlbums()
      setAlbums(data)
    } catch (err) {
      console.warn('Album listesi alinamadi', err)
    } finally {
      setLoading(false)
    }
  }, [])

  const addImage = useCallback(async (payload: GalleryPayload) => {
    setLoading(true)
    try {
      const created = await galleryService.create(payload)
      setImages((prev) => [created, ...prev])
      return created
    } finally {
      setLoading(false)
    }
  }, [])

  const removeImage = useCallback(async (id: string | number) => {
    await galleryService.remove(id)
    setImages((prev) => prev.filter((img) => String(img.id) !== String(id)))
  }, [])

  return { images, albums, loading, fetchImages, fetchAlbums, addImage, removeImage }
}
