
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../components/shared/Card'
import { Button } from '../components/shared/Button'
import { useAuth } from '../hooks/useAuth'
import { LayoutDashboard, FileText, Bookmark, Settings, LogOut, User as UserIcon } from 'lucide-react'

export const UserProfilePage: React.FC = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Card className="p-8 text-center space-y-4">
          <h1 className="text-2xl font-bold">Profil</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Profil bilgilerini görmek için lütfen giriş yap.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link to="/login">
              <Button>Giriş Yap</Button>
            </Link>
            <Link to="/register">
              <Button variant="outline">Kayıt Ol</Button>
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isEditor = user.role === 'editor' || user.role === 'admin';

  return (
    <div className="container mx-auto px-4 py-10 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Profilim</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Hoş geldin, {user.name || user.username}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sol Kolon: Profil Kartı */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6 text-center">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
              {user.username?.[0]?.toUpperCase() || 'K'}
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user.name || user.username}</h2>
            <p className="text-sm text-gray-500 mb-4">{user.email}</p>

            <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold uppercase">
              {user.role === 'admin' ? 'Yönetici' : user.role === 'editor' ? 'Editör' : 'Kullanıcı'}
            </div>

            <div className="mt-6 border-t pt-6 space-y-2">
              <Link to="/settings" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="w-4 h-4 mr-2" /> Hesap Ayarları
                </Button>
              </Link>
              <Button variant="outline" onClick={handleLogout} className="w-full justify-start text-red-600 hover:bg-red-50 hover:border-red-200 border-red-200">
                <LogOut className="w-4 h-4 mr-2" /> Çıkış Yap
              </Button>
            </div>
          </Card>
        </div>

        {/* Sağ Kolon: İçerik ve İstatistikler */}
        <div className="lg:col-span-2 space-y-6">

          {/* Rol Bazlı Hızlı Erişim */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {isEditor ? (
              <>
                <Link to="/editor/dashboard">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500 h-full">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        <LayoutDashboard className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Editör Paneli</h3>
                        <p className="text-sm text-gray-500">İstatistikler ve yönetim</p>
                      </div>
                    </div>
                  </Card>
                </Link>
                <Link to="/editor/posts">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500 h-full">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Yazılarım</h3>
                        <p className="text-sm text-gray-500">İçeriklerini yönet</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </>
            ) : (
              <>
                <Link to="/me/posts">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-500 h-full">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Yazılarım</h3>
                        <p className="text-sm text-gray-500">Paylaştığın gönderiler</p>
                      </div>
                    </div>
                  </Card>
                </Link>
                <Link to="/bookmarks">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-purple-500 h-full">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                        <Bookmark className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Kaydedilenler</h3>
                        <p className="text-sm text-gray-500">Favori içeriklerin</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </>
            )}
          </div>

          {/* Genel İstatistikler (Mock Data - Backend'den bağlanabilir) */}
          <Card className="p-6">
            <h3 className="font-bold text-lg mb-4">Aktivite Özeti</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="block text-2xl font-bold text-gray-800">12</span>
                <span className="text-xs text-gray-500 uppercase">Yazı</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="block text-2xl font-bold text-gray-800">48</span>
                <span className="text-xs text-gray-500 uppercase">Yorum</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="block text-2xl font-bold text-gray-800">156</span>
                <span className="text-xs text-gray-500 uppercase">Beğeni</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="block text-2xl font-bold text-gray-800">5</span>
                <span className="text-xs text-gray-500 uppercase">Topluluk</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
