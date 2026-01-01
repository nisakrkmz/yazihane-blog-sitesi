import React from 'react'
import { Card } from '../components/shared/Card'

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-orange-500">Yasal</p>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Gizlilik Politikası</h1>
          <p className="text-gray-600 mt-2">Verilerinizi nasıl işlediğimiz hakkında özet bilgiler.</p>
        </div>

        <Card className="p-6 space-y-4 bg-white/90">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Toplanan Veriler</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Kayıt, giriş ve içerik paylaşımı sırasında sağladığınız temel hesap bilgilerini toplarız (e-posta, kullanıcı adı).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">2. Kullanım Amaçları</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Kimlik doğrulama, güvenlik, içerik paylaşımı ve size platformla ilgili bildirimler göndermek için verilerinizi kullanırız.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">3. Paylaşım</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Verileriniz üçüncü taraflarla satılmaz; yalnızca yasal zorunluluklar veya hizmeti sağlamak için gerekli alt yüklenicilerle sınırlı paylaşım yapılır.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">4. Haklarınız</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Verilerinize erişme, düzeltme, silme veya işlemeye itiraz etme haklarına sahipsiniz. Bu haklar için bizimle iletişime geçebilirsiniz.
            </p>
          </section>
        </Card>
      </div>
    </div>
  )
}

export default PrivacyPage




