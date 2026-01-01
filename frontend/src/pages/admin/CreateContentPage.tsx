import React, { useState } from "react"
import { Button } from "../../components/shared/Button"
import { Input } from "../../components/shared/Input"
import { Card } from "../../components/shared/Card"
import { useNavigate } from "react-router-dom"
import { announcementService } from "../../services/announcement"
import { galleryService } from "../../services/gallery"
import toast from "react-hot-toast"
import {
    Megaphone,
    Image as ImageIcon,
    Upload,
    X,
    Send,
    FileText
} from "lucide-react"

type ContentType = 'announcement' | 'photo'

export const CreateContentPage: React.FC = () => {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState<ContentType>('announcement')

    // Common State
    const [loading, setLoading] = useState(false)
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")

    // Photo/Announcement specific
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)

    // Photo tags
    const [tags, setTags] = useState<string[]>([])
    const [newTag, setNewTag] = useState("")

    const handleTabChange = (tab: ContentType) => {
        setActiveTab(tab)
        setTitle("")
        setContent("")
        setTags([])
        setSelectedFile(null)
        setPreviewUrl(null)
        setNewTag("")
    }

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

    const handleAddTag = () => {
        if (newTag.trim() && !tags.includes(newTag.trim()) && tags.length < 5) {
            setTags([...tags, newTag.trim()])
            setNewTag("")
        }
    }

    const handleRemoveTag = (indexToRemove: number) => {
        setTags(tags.filter((_, index) => index !== indexToRemove))
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleAddTag()
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!title.trim()) {
            toast.error('Başlık zorunludur')
            return
        }

        setLoading(true)
        try {
            if (activeTab === 'announcement') {
                if (!content.trim()) throw new Error('İçerik zorunludur')
                const created = await announcementService.create({
                    title,
                    content,
                    file: selectedFile || undefined,
                    isPublished: true
                })
                toast.success('Duyuru başarıyla oluşturuldu!')
                if (created.slug) {
                    navigate(`/announcements/${created.slug}`)
                    return
                }
                // Navigate to list (to be implemented) or stay
                // navigate('/admin/announcements') 

            } else if (activeTab === 'photo') {
                if (!selectedFile) throw new Error('Lütfen bir fotoğraf seçin')
                await galleryService.create({
                    title,
                    description: content,
                    tags,
                    file: selectedFile
                })
                toast.success('Fotoğraf galeriye eklendi!')
                // navigate('/admin/gallery')
            }
            // Reset form on success
            setTitle("")
            setContent("")
            setTags([])
            setSelectedFile(null)
            setPreviewUrl(null)
        } catch (error: any) {
            console.error(error)
            toast.error(error.message || 'İşlem başarısız oldu')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-6 space-y-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">İçerik Oluştur</h1>
                <p className="text-gray-600 dark:text-gray-400">Panel üzerinden yeni duyuru veya fotoğraf ekleyin</p>
            </div>

            {/* Tabs */}
            <div className="flex justify-start mb-8 gap-4">
                <button
                    onClick={() => handleTabChange('announcement')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${activeTab === 'announcement'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                        }`}
                >
                    <Megaphone className="w-5 h-5" /> Duyuru Yap
                </button>
                <button
                    onClick={() => handleTabChange('photo')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${activeTab === 'photo'
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                        }`}
                >
                    <ImageIcon className="w-5 h-5" /> Fotoğraf Ekle
                </button>
            </div>

            <Card className="p-6 max-w-4xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Title */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            {activeTab === 'photo' ? 'Başlık / Konu' : 'Başlık'}
                        </label>
                        <Input
                            type="text"
                            placeholder={activeTab === 'photo' ? "Fotoğraf için bir başlık..." : "Duyuru başlığı..."}
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
                            required
                        />
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                            {activeTab === 'photo' ? 'Açıklama' : 'İçerik'}
                        </label>
                        <textarea
                            placeholder={activeTab === 'photo' ? "Fotoğraf hakkında kısa bir açıklama..." : "Duyuru içeriği..."}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full min-h-[150px] p-4 rounded-lg border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white resize-y transition-all"
                            required={activeTab === 'announcement'}
                        />
                    </div>

                    {/* File Upload */}
                    <div className="space-y-3">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                            <Upload className="w-4 h-4" /> Görsel Yükle {activeTab === 'photo' && '(Zorunlu)'}
                        </label>
                        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer relative bg-gray-50 dark:bg-gray-900/50">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileSelect}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                required={activeTab === 'photo'}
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
                                    <ImageIcon className="w-10 h-10 text-gray-400" />
                                    <p>Resim seçmek için tıklayın veya sürükleyin</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Tags (Photo only) */}
                    {activeTab === 'photo' && (
                        <div className="space-y-3">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                                Etiketler
                            </label>
                            <div className="flex gap-2">
                                <Input
                                    type="text"
                                    placeholder="Etiket ekleyin"
                                    value={newTag}
                                    onChange={(e) => setNewTag(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
                                    disabled={tags.length >= 5}
                                />
                                <Button
                                    type="button"
                                    onClick={handleAddTag}
                                    disabled={!newTag.trim() || tags.includes(newTag.trim()) || tags.length >= 5}
                                >
                                    Ekle
                                </Button>
                            </div>
                            {tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag, i) => (
                                        <span key={i} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm flex items-center gap-2">
                                            #{tag}
                                            <button type="button" onClick={() => handleRemoveTag(i)}> <X className="w-3 h-3" /> </button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    <div className="flex justify-end pt-4">
                        <Button
                            type="submit"
                            className={`${activeTab === 'announcement' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-purple-600 hover:bg-purple-700'} text-white px-8`}
                            disabled={loading}
                        >
                            <Send className="w-4 h-4 mr-2" />
                            {loading ? 'Yayınlanıyor...' : 'Yayınla'}
                        </Button>
                    </div>

                </form>
            </Card>
        </div>
    )
}
