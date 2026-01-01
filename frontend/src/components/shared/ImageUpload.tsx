import React, { useRef, useState } from 'react';
import { Upload, X, Loader } from 'lucide-react';
import { postService } from '../../services/post';
import { Button } from './Button';
import toast from 'react-hot-toast';
import clsx from 'clsx';
import { resolveImageUrl } from '../../utils/resolveAssetUrl';

interface ImageUploadProps {
    value?: string;
    onChange: (value: string) => void;
    className?: string;
    label?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
    value,
    onChange,
    className,
    label = 'G«Ùrsel Y«¨kle'
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // Basic validation
        if (!file.type.startsWith('image/')) {
            toast.error('L«¨tfen ge«ıerli bir resim dosyasZÒ se«ıin');
            return;
        }

        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            toast.error('Dosya boyutu 5MB\'dan k«¨«ı«¨k olmalZÒdZÒr');
            return;
        }

        try {
            setIsUploading(true);

            const imageUrl = await postService.uploadCoverImage(file);

            if (imageUrl) {
                onChange(imageUrl);
                toast.success('G«Ùrsel baèYarZÒyla y«¨klendi');
            } else {
                throw new Error('Y«¨kleme baèYarZÒsZÒz');
            }
        } catch (error: any) {
            console.error('Upload error:', error);
            toast.error(error.message || 'G«Ùrsel y«¨klenirken bir hata oluèYtu');
        } finally {
            setIsUploading(false);
            // Reset input so same file can be selected again if needed
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const handleRemove = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        onChange('');
    };

    const triggerUpload = () => {
        if (!isUploading) {
            fileInputRef.current?.click();
        }
    };

    return (
        <div className={clsx("w-full block", className)}>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
            />

            {value ? (
                <div className="relative group w-full h-full min-h-[200px] rounded-xl overflow-hidden border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                    <img
                        src={resolveImageUrl(value)}
                        alt="Uploaded"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.onerror = null;
                            // Basic fallback or logging
                            console.error('Image load failed:', value);
                            // Only retry if it doesn't start with /uploads and isn't http
                            if (value && !value.startsWith('http') && !value.startsWith('/')) {
                                target.src = `/uploads/${value}`;
                            } else if (value && value.startsWith('/uploads') && !value.startsWith('http')) {
                                // Try prepending API URL if proxy fails? 
                                // target.src = 'http://localhost:3000' + value;
                            }
                        }}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            className="bg-white/90 border-white/90 hover:bg-white text-gray-900"
                            onClick={triggerUpload}
                        >
                            <Upload className="w-4 h-4 mr-2" />
                            DeZYièYtir
                        </Button>
                        <Button
                            type="button"
                            className="bg-red-600 hover:bg-red-700 text-white border-none"
                            onClick={handleRemove}
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            ) : (
                <div
                    onClick={triggerUpload}
                    className={clsx(
                        "relative flex flex-col items-center justify-center w-full h-full min-h-[200px]",
                        "border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl",
                        "bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800",
                        "transition-all cursor-pointer group",
                        isUploading && "opacity-50 pointer-events-none"
                    )}
                >
                    {isUploading ? (
                        <div className="flex flex-col items-center gap-3">
                            <Loader className="w-8 h-8 text-orange-600 animate-spin" />
                            <span className="text-sm text-gray-500">Y«¨kleniyor...</span>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-3 text-gray-500 dark:text-gray-400 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
                            <div className="p-4 rounded-full bg-white dark:bg-gray-800 shadow-sm group-hover:shadow-md transition-all">
                                <Upload className="w-6 h-6" />
                            </div>
                            <div className="text-center">
                                <p className="font-medium text-gray-900 dark:text-gray-200">{label}</p>
                                <p className="text-xs mt-1 text-gray-400">PNG, JPG, GIF (Max 5MB)</p>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
