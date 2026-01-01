import React, { useState } from "react"
import { Button } from "../../components/shared/Button"
import { Input } from "../../components/shared/Input"
import { Card } from "../../components/shared/Card"
import { useNavigate } from "react-router-dom"
import { galleryService } from "../../services/gallery"
import toast from "react-hot-toast"
import {
    Image as ImageIcon,
    Upload,
    X,
    Send,
    FileText,
    ArrowLeft
} from "lucide-react"

export const CreateGalleryPhotoPage: React.FC = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("") // Explicitly named description instead of generic content
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [tags, setTags] = useState<string[]>([])
    const [newTag, setNewTag] = useState("")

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
        if (!selectedFile) {

            toast.error('Lütfen bir fotoğraf seçin')
            return
        }

        setLoading(true)
        try {
            await galleryService.create({
                title,
                description,
                tags,
                file: selectedFile
            })
            toast.success('Fotoğraf galeriye eklendi!')
            navigate('/admin/gallery')
        } catch (error: any) {
            // console.error("Submission error:", error)
            toast.error(error.message || 'İşlem başarısız oldu')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-6 space-y-6">
            <div className="mb-8 flex items-center gap-4">
                <Button variant="outline" onClick={() => navigate('/admin/gallery')}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Geri
                </Button>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Fotoğraf Ekle</h1>
                    <p className="text-gray-600 dark:text-gray-400">Galeriye yeni bir fotoğraf yükleyin</p>
                </div>
            </div>

            <Card className="p-6 max-w-4xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Title */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            Başlık / Konu
                        </label>
                        <Input
                            type="text"
                            placeholder="Fotoğraf için bir başlık..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Açıklama
                        </label>
                        <textarea
                            placeholder="Fotoğraf hakkında kısa bir açıklama..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full min-h-[100px] p-4 rounded-lg border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-purple-500 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white resize-y transition-all"
                        />
                    </div>

                    {/* File Upload */}
                    <div className="space-y-3">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                            <Upload className="w-4 h-4" /> Görsel Yükle (Zorunlu)
                        </label>
                        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer relative bg-gray-50 dark:bg-gray-900/50">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileSelect}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                required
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

                    {/* Tags */}
                    <div className="space-y-3">
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Etiketler
                        </label>
                        <div className="flex gap-2">
                            <Input
                                type="text"
                                placeholder="Etiket ekleyin (Enter)"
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

                    <div className="flex justify-end pt-4">
                        <Button
                            type="submit"
                            className="bg-purple-600 hover:bg-purple-700 text-white px-8"
                            disabled={loading}
                        >
                            <Send className="w-4 h-4 mr-2" />
                            {loading ? 'Yükleniyor...' : 'Yükle'}
                        </Button>
                    </div>

                </form>
            </Card>
        </div>
    )
}
