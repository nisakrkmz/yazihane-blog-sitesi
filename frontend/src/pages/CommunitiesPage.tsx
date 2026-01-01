
import React, { useState, useEffect } from 'react'
import { CommunityCard } from '../components/features/community/CommunityCard'
import { Community } from '../types'
import { useAuth } from '../hooks/useAuth'
import { UploadCloud } from 'lucide-react'
import { Button } from '../components/shared/Button'
import api from '../services/api' // api servisini import et

export const CommunitiesPage: React.FC = () => {
  const { user } = useAuth()
  const [communities, setCommunities] = useState<Community[]>([])
  const [loading, setLoading] = useState(false)

  const canCreate = user && ['admin', 'editor'].includes(user.role || '')

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    membersCount: '',
  })
  const [file, setFile] = useState<File | null>(null)

  useEffect(() => {
    fetchCommunities()
  }, [])

  const fetchCommunities = async () => {
    try {
      const { data } = await api.get<Community[]>('/communities')
      setCommunities(data)
    } catch (error) {
      console.error('Failed to fetch communities', error)
    }
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formData.name.trim()) return

    setLoading(true)
    try {
      const data = new FormData()
      data.append('name', formData.name.trim())
      data.append('description', formData.description.trim())
      data.append('membersCount', formData.membersCount || '1')
      if (file) {
        data.append('image', file)
      }

      // api.post otomatik olarak Authorization header ekler (interceptor sayesinde)
      await api.post('/communities', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })

      await fetchCommunities()
      setFormData({ name: '', description: '', membersCount: '' })
      setFile(null)
    } catch (error) {
      console.error(error)
      alert('Bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">Topluluklar</h1>

      {canCreate && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">Yeni topluluk ekle</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            İsim, açıklama ve bir kapak görseli yükleyerek yeni bir topluluk oluşturun.
          </p>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                Topluluk adı
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
              />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                Başlangıç üye sayısı (Opsiyonel)
              </label>
              <input
                type="number"
                name="membersCount"
                min={1}
                value={formData.membersCount}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                Açıklama
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                Kapak görseli
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
              />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <Button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white"
              >
                {loading ? 'Yükleniyor...' : <><UploadCloud className="w-4 h-4" /> Topluluğu Oluştur</>}
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {communities.map(community => (
          <CommunityCard key={community.id} community={community} />
        ))}
        {!communities.length && (
          <p className="col-span-full text-center text-gray-500 py-10">Henüz hiç topluluk yok.</p>
        )}
      </div>
    </div>
  )
}
