import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../components/shared/Card'
import { Button } from '../components/shared/Button'

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <Card className="p-10 text-center space-y-4">
        <p className="text-sm font-semibold text-orange-500">404</p>
        <h1 className="text-3xl font-bold">Sayfa bulunamadı</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Ulaştığınız rota mevcut değil veya kaldırılmış olabilir.
        </p>
        <div className="flex items-center justify-center">
          <Link to="/">
            <Button>Ana sayfaya dön</Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
