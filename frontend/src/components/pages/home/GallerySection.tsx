import React, { useEffect, useState } from 'react'
import type { GalleryImage } from '../../../types'
import type { Album } from '../../../services/gallery'
import { Card } from '../../shared/Card'
import { Link } from 'react-router-dom'
import { Folder } from 'lucide-react'

type Props = {
  images: GalleryImage[]
  albums?: Album[]
  loading: boolean
  canManage?: boolean
  showViewAllLink?: boolean
  onAddImage?: (payload: { title: string; description?: string; tags?: string[]; file: File }) => Promise<void>
}

export const GallerySection: React.FC<Props> = ({ images, albums = [], loading, canManage = false, showViewAllLink = false, onAddImage }) => {
  const [title, setTitle] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [tags, setTags] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  const handleSubmit: React.FormEventHandler = async (e) => {
    e.preventDefault()
    if (!onAddImage || !canManage) return
    if (!title.trim() || !file) {
      setError('Başlık ve görsel seçimi zorunlu.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await onAddImage({
        title: title.trim(),
        file,
        tags: tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      })
      setTitle('')
      setFile(null)
      setTags('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bir hata oluştu')
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    if (!selectedImage) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImage(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedImage])

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Fotoğraf Galerisi</h2>
          <p className="text-sm text-gray-600">Öne çıkan albümler ve kareler</p>
        </div>
        {showViewAllLink && (
          <Link to="/gallery" className="text-orange-600 hover:text-orange-700 font-medium text-sm">
            Tümünü Gör →
          </Link>
        )}
      </div>

      {canManage && (
        <Card className="p-4 mb-6 bg-white/90 border-orange-100">
          <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-4 items-end">
            <div className="md:col-span-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Başlık</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                placeholder="Örn: Sahil"
              />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Görsel</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full text-sm"
              />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Etiketler</label>
              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                placeholder="manzara, deniz"
              />
            </div>
            <div className="md:col-span-1 flex flex-col gap-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-orange-600 text-white py-2 text-sm font-semibold hover:bg-orange-700 disabled:opacity-60"
              >
                {submitting ? 'Yükleniyor...' : 'Galeriye ekle'}
              </button>
              {error && <p className="text-xs text-red-600">{error}</p>}
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="h-56 bg-gray-200 animate-pulse">
              <span className="sr-only">Yükleniyor...</span>
            </Card>
          ))}
        </div>
      ) : albums.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {albums.map((album) => (
            <Link key={album.id} to={`/gallery/${album.slug}`} className="block">
              <div className="relative overflow-hidden rounded-xl shadow-md group bg-white hover:shadow-xl transition-all h-64 border border-orange-100 hover:-translate-y-1">
                {/* Album Cover */}
                <div className="h-2/3 bg-orange-100 relative overflow-hidden">
                  {album.GalleryImages && album.GalleryImages.length > 0 ? (
                    <img
                      src={album.GalleryImages[0].imageUrl}
                      alt={album.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-orange-300">
                      <Folder size={48} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                </div>
                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-orange-600 transition-colors truncate">{album.title}</h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{album.description || 'Açıklama yok'}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              className="relative overflow-hidden rounded-2xl shadow-lg group bg-white aspect-[4/5] cursor-pointer"
              onClick={() => setSelectedImage(img)}
            >
              <img
                src={img.imageUrl}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:z-10"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                <p className="text-xs uppercase tracking-widest text-orange-400 font-bold mb-1">Admin Galeri</p>
                <h3 className="text-xl font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{img.title}</h3>
                {img.description && (
                  <p className="text-sm text-gray-200 mt-2 line-clamp-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {img.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center bg-white/90">
          <p className="text-gray-700">Henüz içerik eklenmedi.</p>
        </Card>
      )}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-h-[85vh] max-w-[85vw] rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.imageUrl}
              alt={selectedImage.title}
              className="max-h-[85vh] max-w-[85vw] rounded-2xl object-contain"
            />
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-sm font-semibold text-white"
              aria-label="Close"
            >
              X
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
