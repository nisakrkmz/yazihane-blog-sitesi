import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { communityService } from '../services/community';
import { Button } from '../components/shared/Button';
import { Input } from '../components/shared/Input';
import { Card } from '../components/shared/Card';
import { Users } from 'lucide-react';

export const CreateCommunityRequestPage: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      toast.error('Topluluk adı ve açıklaması zorunludur.');
      return;
    }

    setLoading(true);
    try {
      const { message } = await communityService.request({ name, description, image });
      toast.success(message);
      navigate('/communities');
    } catch (error) {
      setLoading(false);
      const errorMessage = error instanceof Error ? error.message : 'Bilinmeyen bir hata oluştu.';
      toast.error(`Talep gönderilemedi: ${errorMessage}`);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl py-10 px-4">
      <Card className="p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <Users className="w-8 h-8 text-orange-600" />
          <div>
            <h1 className="text-2xl font-bold">Topluluk Oluşturma Talebi</h1>
            <p className="text-gray-600">Topluluğunuzu oluşturmak için formu doldurun. Talebiniz admin onayından sonra yayınlanacaktır.</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
              Topluluk Adı
            </label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn: Kitap Kulübü"
              required
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">
              Açıklama
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm min-h-[150px]"
              placeholder="Topluluğunuzun amacını ve kimlere hitap ettiğini açıklayın."
              required
            />
          </div>
          <div>
            <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-1">
              Topluluk Görseli (İsteğe bağlı)
            </label>
            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
              className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
            />
          </div>
          <div className="text-right">
            <Button type="submit" disabled={loading}>
              {loading ? 'Gönderiliyor...' : 'Talep Gönder'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
