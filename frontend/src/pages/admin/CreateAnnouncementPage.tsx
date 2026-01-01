import React, { useEffect, useState } from "react"
import { Button } from "../../components/shared/Button"
import { Input } from "../../components/shared/Input"
import { Card } from "../../components/shared/Card"
import { useNavigate, useParams, useLocation } from "react-router-dom"
import { announcementService } from "../../services/announcement"
import toast from "react-hot-toast"
import {
    Megaphone,
    Upload,
    X,
    Send,
    FileText,
    ArrowLeft,
    Save
} from "lucide-react"
import { resolveImageUrl } from "../../utils/resolveAssetUrl"
import type { Announcement } from "../../types"

export const CreateAnnouncementPage: React.FC = () => {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    const location = useLocation()
    const isEdit = !!id

    const [loading, setLoading] = useState(false)
    const [loadingData, setLoadingData] = useState(false)
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [isPublished, setIsPublished] = useState(true)
    const [pinned, setPinned] = useState(false)

    const applyAnnouncement = (data: Announcement) => {
        setTitle(data.title || "")
        setContent(data.content || "")
        setPinned(!!data.pinned)
        setIsPublished(data.status === 'published' || data.isPublished === true)
        setPreviewUrl(data.imageUrl ? resolveImageUrl(data.imageUrl) : null)
    }

    useEffect(() => {
        if (!isEdit || !id) return

        const stateAnnouncement = (location.state as { announcement?: Announcement } | null)?.announcement
        if (stateAnnouncement) {
            applyAnnouncement(stateAnnouncement)
        }

        const loadAnnouncement = async () => {
            setLoadingData(true)
            try {
                const data = await announcementService.getById(id)
                applyAnnouncement(data)
            } catch (error: any) {
                toast.error(error.message || 'Duyuru yüklenemedi')
            } finally {
                setLoadingData(false)
            }
        }

        loadAnnouncement()
    }, [id, isEdit, location.state])

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error("Dosya boyutu 5MB'dan küçük olmalıdır")
                return
            }
            setSelectedFile(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!title.trim()) {
            toast.error('Başlık zorunludur')
            return
        }
        if (!content.trim()) {
            toast.error('İçerik zorunludur')
            return
        }

        setLoading(true)
        try {
            if (isEdit && id) {
                await announcementService.update(id, {
                    title,
                    content,
                    file: selectedFile || undefined,
                    isPublished,
                    pinned
                })
                toast.success('Duyuru güncellendi')
            } else {
                const created = await announcementService.create({
                    title,
                    content,
                    file: selectedFile || undefined,
                    isPublished,
                    pinned
                })
                toast.success('Duyuru başarıyla oluşturuldu!')
                if (created.slug) {
                    navigate(`/announcements/${created.slug}`)
                    return
                }
            }
            navigate('/admin/announcements')
        } catch (error: any) {
            console.error(error)
            toast.error(error.message || 'İşlem başarısız oldu')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-6 space-y-6">
            <div className="mb-8 flex items-center gap-4">
                <Button variant="outline" onClick={() => navigate('/admin/announcements')}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Geri
                </Button>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        {isEdit ? 'Duyuru Düzenle' : 'Yeni Duyuru'}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {isEdit ? 'Duyuruyu güncelleyin' : 'Yeni bir duyuru oluşturun ve yayınlayın'}
                    </p>
                </div>
            </div>

            <Card className="p-6 max-w-4xl">
                {loadingData ? (
                    <p className="text-gray-500">Yükleniyor...</p>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Title */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                <Megaphone className="w-4 h-4" />
                                Başlık
                            </label>
                            <Input
                                type="text"
                                placeholder="Duyuru başlığı..."
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
                                required
                            />
                        </div>

                        {/* Content */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                <FileText className="w-4 h-4" />
                                İçerik
                            </label>
                            <textarea
                                placeholder="Duyuru içeriği..."
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                className="w-full min-h-[150px] p-4 rounded-lg border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white resize-y transition-all"
                                required
                            />
                        </div>

                        {/* File Upload */}
                        <div className="space-y-3">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                <Upload className="w-4 h-4" /> Görsel Yükle (Opsiyonel)
                            </label>
                            <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer relative bg-gray-50 dark:bg-gray-900/50">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileSelect}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                {previewUrl ? (
                                    <div className="relative inline-block">
                                        <img src={previewUrl} alt="Preview" className="max-h-64 rounded-lg shadow-sm" />
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault()
                                                setSelectedFile(null)
                                                setPreviewUrl(null)
                                            }}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center gap-2 text-gray-500 dark:text-gray-400">
                                        <Upload className="w-10 h-10 text-gray-400" />
                                        <p>Resim seçmek için tıklayın veya sürükleyin</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    checked={isPublished}
                                    onChange={(e) => setIsPublished(e.target.checked)}
                                    className="rounded text-orange-600 focus:ring-orange-500"
                                />
                                <span className="text-sm font-medium text-gray-700">Yayınla</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    checked={pinned}
                                    onChange={(e) => setPinned(e.target.checked)}
                                    className="rounded text-orange-600 focus:ring-orange-500"
                                />
                                <span className="text-sm font-medium text-gray-700">Sabitle</span>
                            </label>
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button
                                type="submit"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8"
                                disabled={loading}
                            >
                                {isEdit ? <Save className="w-4 h-4 mr-2" /> : <Send className="w-4 h-4 mr-2" />}
                                {loading ? 'Kaydediliyor...' : (isEdit ? 'Güncelle' : 'Yayınla')}
                            </Button>
                        </div>

                    </form>
                )}
            </Card>
        </div>
    )
}


