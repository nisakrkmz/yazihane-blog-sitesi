import React from 'react'
import { Card } from '../components/shared/Card'

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-orange-500">Yasal</p>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Kullanım Şartları</h1>
          <p className="text-gray-600 mt-2">Platformumuzu kullanırken geçerli olan temel koşullar.</p>
        </div>

        <Card className="p-6 space-y-4 bg-white/90">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Hesap ve Güvenlik</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Hesabınızın güvenliğinden siz sorumlusunuz. Hesabınızla yapılan işlemlerden sorumlu olduğunuzu kabul edersiniz.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">2. İçerik Kuralları</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Paylaştığınız içeriklerin yasalara, telif haklarına ve topluluk kurallarına uygun olmasını taahhüt edersiniz.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">3. Hizmet Değişiklikleri</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Hizmetleri değiştirme veya sonlandırma hakkımız saklıdır. Önemli değişikliklerde kullanıcıları bilgilendirmek için makul çaba gösteririz.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">4. Sorumluluk Reddi</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Platform &quot;olduğu gibi&quot; sağlanır. Kesintisiz veya hatasız çalışacağına dair garanti verilmez.
            </p>
          </section>
        </Card>
      </div>
    </div>
  )
}

export default TermsPage




