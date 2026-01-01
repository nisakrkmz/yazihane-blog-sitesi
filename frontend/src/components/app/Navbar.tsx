import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ThemeToggle } from '../shared/ThemeToggle';
import { Input } from '../shared/Input';
import { Button } from '../shared/Button';
import { useAuth } from '../../hooks/useAuth';
import {
  Menu,
  X,
  Search,
  User,
  Settings,
  LogOut,
  ChevronDown,
  FilePlus2,
  Users,
  Shield,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../shared/DropdownMenu';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const onSearchSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = String(formData.get('q') || '').trim();
    navigate(q ? `/?q=${encodeURIComponent(q)}` : '/');
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { to: '/', text: 'Ana Sayfa' },
    { to: '/communities', text: 'Topluluklar' },
    { to: '/about', text: 'Hakkımızda' },
    { to: '/contact', text: 'İletişim' },
  ];

  const userLinks = [
    { to: '/create', text: 'İçerik Oluştur', icon: FilePlus2, roles: ['user'] },
    { to: '/communities/request', text: 'Topluluk Talep Et', icon: Users, roles: ['user'] },
    { to: '/admin', text: 'Yönetim Paneli', icon: Shield, roles: ['admin'] },
  ];

  const renderLinks = (isMobile = false) => {
    const commonClass = "hover:text-orange-600 dark:hover:text-orange-400 transition-colors";
    const mobileClass = isMobile ? "block py-2" : "";

    const filteredUserLinks = userLinks.filter(link => user && link.roles.includes(user.role as string));

    return (
      <>
        {navLinks.map(link => (
          <Link key={link.to} to={link.to} className={`${commonClass} ${mobileClass}`} onClick={() => isMobile && setIsMobileMenuOpen(false)}>
            {link.text}
          </Link>
        ))}
        {filteredUserLinks.map(link => (
          <Link key={link.to} to={link.to} className={`${commonClass} ${mobileClass}`} onClick={() => isMobile && setIsMobileMenuOpen(false)}>
            {link.text}
          </Link>
        ))}
      </>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="font-bold text-orange-600 text-xl">
          Yazıhane
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
            {renderLinks()}
          </nav>
          <form onSubmit={onSearchSubmit}>
            <div className="w-[280px] relative">
              <Input name="q" placeholder="Ara..." className="h-9 pl-10" />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </form>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {user && user.role === 'user' ? (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="outline" className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {user?.username?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to="/profile" className="flex items-center w-full cursor-pointer">
                    <User className="w-4 h-4 mr-2" />
                    Profilim
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/settings" className="flex items-center w-full cursor-pointer">
                    <Settings className="w-4 h-4 mr-2" />
                    Ayarlar
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="text-red-600 dark:text-red-400">
                  <LogOut className="w-4 h-4 mr-2" />
                  Çıkış Yap
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/login">
                <Button variant="outline" size="sm">
                  {user && user.role === 'admin' ? 'Panele Git' : 'Giriş Yap'}
                </Button>
              </Link>
              {!user && (
                <Link to="/register">
                  <Button size="sm">Kayıt Ol</Button>
                </Link>
              )}
            </div>
          )}
          <div className="md:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 p-4 border-t border-gray-200 dark:border-gray-800">
          <nav className="flex flex-col gap-4 text-sm font-medium text-gray-600 dark:text-gray-300">
            {renderLinks(true)}
            {(!user || user.role !== 'user') && (
              <>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  {user && user.role === 'admin' ? 'Panele Git' : 'Giriş Yap'}
                </Link>
                {!user && (
                  <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                    Kayıt Ol
                  </Link>
                )}
              </>
            )}
          </nav>
          <form onSubmit={onSearchSubmit} className="mt-4">
            <div className="relative">
              <Input name="q" placeholder="Ara..." className="h-9 pl-10" />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </form>
        </div>
      )}
    </header>
  );
};
