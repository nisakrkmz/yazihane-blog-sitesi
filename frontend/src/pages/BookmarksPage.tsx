import React from 'react';
import { Card } from '../components/shared/Card';
import { Bookmark } from 'lucide-react';

export const BookmarksPage: React.FC = () => {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <Card className="p-8 text-center bg-gray-50 border-dashed border-2 border-gray-300">
                <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bookmark className="w-8 h-8" />
                </div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Kaydedilenler</h1>
                <p className="text-gray-600">Henüz kaydedilmiş bir içerik yok.</p>
                <p className="text-sm text-gray-500 mt-2">(Bu özellik yakında aktif olacak)</p>
            </Card>
        </div>
    );
};
